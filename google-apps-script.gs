/**
 * GOOGLE APPS SCRIPT - NHẬN XÁC NHẬN THAM DỰ (RSVP) TỪ THIỆP CƯỚI ONLINE
 * Tự động phân biệt khách xác nhận từ thiệp Nhà Trai và thiệp Nhà Gái.
 *
 * HƯỚNG DẪN CÀI ĐẶT (CHỈ MẤT ~2 PHÚT):
 * 1. Tạo 1 file Google Sheets mới tại https://sheets.new
 * 2. Trên thanh menu chọn: Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xóa hết code mẫu trong file Code.gs, dán toàn bộ code này vào và bấm Lưu (Ctrl + S)
 * 4. Bấm nút "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment):
 *    - Chọn loại (Select type): "Ứng dụng web" (Web app)
 *    - Thực thi dưới tư cách (Execute as): "Tôi" (Me)
 *    - Người có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone)
 *    -> Bấm "Triển khai" (Deploy) -> Cấp quyền truy cập -> Copy đường link Web app (.../exec)
 * 5. Dán link Web app đó vào dòng `rsvpWebhookUrl: "LINK_CUA_BAN"` trong index.html, nha-gai.html (và config.js)
 */

const SPREADSHEET_ID = "1Db5tTnw0xaPThMcLQf2AHFwbRDL3R-C6yZe0utUlqXY";
const SHEET_ALL = "Tổng Hợp RSVP";
const SHEET_GROOM = "Nhà Trai";
const SHEET_BRIDE = "Nhà Gái";
const SHEET_SUMMARY = "Thống Kê Nhanh";

const HEADERS = [
  "Thời gian gửi",
  "Phía thiệp",
  "Họ và tên",
  "Số điện thoại",
  "Số lượng người",
  "Trạng thái",
  "Tên trên link mời"
];

function doGet(e) {
  const action = e && e.parameter ? String(e.parameter.action || "").trim() : "";
  if (action === "list") {
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
      const sheet = ss.getSheetByName(SHEET_ALL);
      const rsvps = [];
      if (sheet && sheet.getLastRow() > 1) {
        const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
        for (let i = 0; i < values.length; i++) {
          const row = values[i];
          rsvps.push({
            time: row[0] instanceof Date
              ? Utilities.formatDate(row[0], "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss")
              : String(row[0] || ""),
            side: String(row[1] || "").trim(),
            name: String(row[2] || "").trim(),
            phone: String(row[3] || "").replace(/^'/, "").trim(),
            count: Number(row[4]) || 1,
            status: String(row[5] || "Tham dự").trim(),
            guestParam: String(row[6] || "").trim()
          });
        }
      }
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, rsvps }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: String(err), rsvps: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      message: "Webhook Google Sheets RSVP (Nhà Trai / Nhà Gái) đã sẵn sàng!"
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const data = parsePayload_(e);
    const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);

    const rawSide = String(data.side || data.invitation_side || "").trim();
    const isBride = /gái|bride|nha-gai/i.test(rawSide);
    const sideLabel = isBride ? "Nhà Gái" : "Nhà Trai";

    const timeStr = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");
    const name = String(data.name || "").trim() || "Khách ẩn danh";
    const phone = String(data.phone || "").trim();
    const count = Number(data.count || data.guest_count || 1) || 1;
    const status = String(data.status || data.rsvp_status || "Tham dự").trim();
    const guestParam = String(data.guestParam || "").trim();

    const row = [
      timeStr,
      sideLabel,
      name,
      phone ? "'" + phone : "", // Giữ nguyên số 0 đầu SĐT
      count,
      status,
      guestParam
    ];

    const allSheet = getOrCreateDataSheet_(ss, SHEET_ALL, "#8e1526");
    allSheet.appendRow(row);

    const sideSheetName = isBride ? SHEET_BRIDE : SHEET_GROOM;
    const sideColor = isBride ? "#a81c30" : "#680d19";
    const sideSheet = getOrCreateDataSheet_(ss, sideSheetName, sideColor);
    sideSheet.appendRow(row);

    ensureSummarySheet_(ss);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, side: sideLabel }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function parsePayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Fallback sang e.parameter bên dưới nếu không phải JSON
    }
  }
  return (e && e.parameter) ? e.parameter : {};
}

function getOrCreateDataSheet_(ss, name, headerColor) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setBackground(headerColor)
      .setFontColor("#ffffff")
      .setFontWeight("bold")
      .setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 110);
    sheet.setColumnWidth(3, 210);
    sheet.setColumnWidth(4, 130);
    sheet.setColumnWidth(5, 130);
    sheet.setColumnWidth(6, 170);
    sheet.setColumnWidth(7, 190);
  }
  return sheet;
}

function ensureSummarySheet_(ss) {
  if (ss.getSheetByName(SHEET_SUMMARY)) return;
  const sheet = ss.insertSheet(SHEET_SUMMARY, 0);
  const rows = [
    ["THỐNG KÊ KHÁCH XÁC NHẬN THAM DỰ", "", "", ""],
    ["Phân loại", "Tổng phản hồi", "Số lượt Tham dự", "Tổng số người đi", "Số lượt Không đến"],
    [
      "Nhà Trai",
      `=COUNTIF('${SHEET_ALL}'!B2:B,"Nhà Trai")`,
      `=COUNTIFS('${SHEET_ALL}'!B2:B,"Nhà Trai",'${SHEET_ALL}'!F2:F,"Tham dự")`,
      `=SUMIFS('${SHEET_ALL}'!E2:E,'${SHEET_ALL}'!B2:B,"Nhà Trai",'${SHEET_ALL}'!F2:F,"Tham dự")`,
      `=COUNTIFS('${SHEET_ALL}'!B2:B,"Nhà Trai",'${SHEET_ALL}'!F2:F,"Không thể tham dự")`
    ],
    [
      "Nhà Gái",
      `=COUNTIF('${SHEET_ALL}'!B2:B,"Nhà Gái")`,
      `=COUNTIFS('${SHEET_ALL}'!B2:B,"Nhà Gái",'${SHEET_ALL}'!F2:F,"Tham dự")`,
      `=SUMIFS('${SHEET_ALL}'!E2:E,'${SHEET_ALL}'!B2:B,"Nhà Gái",'${SHEET_ALL}'!F2:F,"Tham dự")`,
      `=COUNTIFS('${SHEET_ALL}'!B2:B,"Nhà Gái",'${SHEET_ALL}'!F2:F,"Không thể tham dự")`
    ],
    [
      "TỔNG CỘNG 2 BÊN",
      "=SUM(B3:B4)",
      "=SUM(C3:C4)",
      "=SUM(D3:D4)",
      "=SUM(E3:E4)"
    ]
  ];

  sheet.getRange(1, 1, 1, 5).merge().setValue(rows[0][0])
    .setBackground("#8e1526").setFontColor("#ffffff").setFontWeight("bold")
    .setFontSize(13).setHorizontalAlignment("center");
  sheet.getRange(2, 1, 1, 5).setValues([rows[1]])
    .setBackground("#f7e7be").setFontColor("#680d19").setFontWeight("bold")
    .setHorizontalAlignment("center");
  sheet.getRange(3, 1, 3, 5).setValues(rows.slice(2));
  sheet.getRange(5, 1, 1, 5).setFontWeight("bold").setBackground("#fdf2f4");
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidths(2, 4, 150);
}
