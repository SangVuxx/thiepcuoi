// Lich cuoi theo thiep in; gio bua com chua duoc xac nhan.
const WEDDING_DETAILS = {
  "groom": {
    "side": "groom",
    "sideLabel": "Nhà Trai",
    "invitationType": "Thiệp Mời Thành Hôn",
    "title": "Lễ Thành Hôn",
    "subTitle": "Trân trọng kính mời quý vị tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi.",
    "solarDate": "2026-12-20T12:00:00+07:00",
    "solarDateText": "Chủ Nhật, 20.12.2026",
    "lunarDateText": "Tức ngày 12 tháng 11 năm Bính Ngọ",
    "timeText": "12:00 · Chủ Nhật, 20.12.2026",
    "locationName": "Tư gia nhà trai",
    "hallName": "Lễ Thành Hôn",
    "address": "Xóm 6 Phúc Thắng, xã Rạng Đông, tỉnh Ninh Bình",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=T%C6%B0%20gia%20nh%C3%A0%20trai%2C%20X%C3%B3m%206%20Ph%C3%BAc%20Th%E1%BA%AFng%2C%20x%C3%A3%20R%E1%BA%A1ng%20%C4%90%C3%B4ng%2C%20t%E1%BB%89nh%20Ninh%20B%C3%ACnh",
    "meal": {
      "title": "Bữa cơm thân mật",
      "date": "2026-12-19",
      "solarDateText": "Thứ Bảy, 19.12.2026",
      "lunarDateText": "Tức ngày 11 tháng 11 năm Bính Ngọ",
      "timeText": "Giờ tiệc: theo lời mời riêng",
      "locationName": "Tư gia nhà trai",
      "address": "Xóm 6 Phúc Thắng, xã Rạng Đông, tỉnh Ninh Bình",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=T%C6%B0%20gia%20nh%C3%A0%20trai%2C%20X%C3%B3m%206%20Ph%C3%BAc%20Th%E1%BA%AFng%2C%20x%C3%A3%20R%E1%BA%A1ng%20%C4%90%C3%B4ng%2C%20t%E1%BB%89nh%20Ninh%20B%C3%ACnh"
    },
    "ceremony": {
      "title": "Lễ Thành Hôn",
      "timeText": "12:00",
      "solarDateText": "Chủ Nhật, 20.12.2026",
      "lunarDateText": "Tức ngày 12 tháng 11 năm Bính Ngọ",
      "locationName": "Tư gia nhà trai",
      "address": "Xóm 6 Phúc Thắng, xã Rạng Đông, tỉnh Ninh Bình",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=T%C6%B0%20gia%20nh%C3%A0%20trai%2C%20X%C3%B3m%206%20Ph%C3%BAc%20Th%E1%BA%AFng%2C%20x%C3%A3%20R%E1%BA%A1ng%20%C4%90%C3%B4ng%2C%20t%E1%BB%89nh%20Ninh%20B%C3%ACnh"
    },
    "timeline": [
      {
        "time": "19.12.2026",
        "title": "Bữa cơm thân mật",
        "desc": "Tư gia nhà trai · Giờ tiệc theo lời mời riêng"
      },
      {
        "time": "12:00 · 20.12.2026",
        "title": "Lễ Thành Hôn",
        "desc": "Tư gia nhà trai"
      }
    ]
  },
  "bride": {
    "side": "bride",
    "sideLabel": "Nhà Gái",
    "invitationType": "Thiệp Mời Vu Quy",
    "title": "Lễ Vu Quy",
    "subTitle": "Trân trọng kính mời quý vị tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi.",
    "solarDate": "2026-12-20T06:00:00+07:00",
    "solarDateText": "Chủ Nhật, 20.12.2026",
    "lunarDateText": "Tức ngày 12 tháng 11 năm Bính Ngọ",
    "timeText": "06:00 · Chủ Nhật, 20.12.2026",
    "locationName": "Tư gia nhà gái",
    "hallName": "Lễ Vu Quy",
    "address": "Khu 6, xã Yên Kỳ, tỉnh Phú Thọ",
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=T%C6%B0%20gia%20nh%C3%A0%20g%C3%A1i%2C%20Khu%206%2C%20x%C3%A3%20Y%C3%AAn%20K%E1%BB%B3%2C%20t%E1%BB%89nh%20Ph%C3%BA%20Th%E1%BB%8D",
    "meal": {
      "title": "Bữa cơm thân mật",
      "date": "2026-12-19",
      "solarDateText": "Thứ Bảy, 19.12.2026",
      "lunarDateText": "Tức ngày 11 tháng 11 năm Bính Ngọ",
      "timeText": "Giờ tiệc: theo lời mời riêng",
      "locationName": "Nhà hàng Sơn Tám",
      "address": "Khu 6, xã Yên Kỳ, tỉnh Phú Thọ",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0%20h%C3%A0ng%20S%C6%A1n%20T%C3%A1m%2C%20Khu%206%2C%20x%C3%A3%20Y%C3%AAn%20K%E1%BB%B3%2C%20t%E1%BB%89nh%20Ph%C3%BA%20Th%E1%BB%8D"
    },
    "ceremony": {
      "title": "Lễ Vu Quy",
      "timeText": "06:00",
      "solarDateText": "Chủ Nhật, 20.12.2026",
      "lunarDateText": "Tức ngày 12 tháng 11 năm Bính Ngọ",
      "locationName": "Tư gia nhà gái",
      "address": "Khu 6, xã Yên Kỳ, tỉnh Phú Thọ",
      "mapUrl": "https://www.google.com/maps/search/?api=1&query=T%C6%B0%20gia%20nh%C3%A0%20g%C3%A1i%2C%20Khu%206%2C%20x%C3%A3%20Y%C3%AAn%20K%E1%BB%B3%2C%20t%E1%BB%89nh%20Ph%C3%BA%20Th%E1%BB%8D"
    },
    "timeline": [
      {
        "time": "19.12.2026",
        "title": "Bữa cơm thân mật",
        "desc": "Nhà hàng Sơn Tám · Giờ tiệc theo lời mời riêng"
      },
      {
        "time": "06:00 · 20.12.2026",
        "title": "Lễ Vu Quy",
        "desc": "Tư gia nhà gái"
      }
    ]
  }
};
