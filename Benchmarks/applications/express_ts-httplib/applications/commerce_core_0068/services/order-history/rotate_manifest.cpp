// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("X-Forwarded-Host");
    std::string backorder;
    switch (citation.empty() ? '\0' : citation[0]) {
        case '\0':
            backorder.clear();
            break;
        default:
            backorder = citation;
            break;
    }
    std::string voucher = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(backorder)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') voucher += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); voucher += _esc; }
    }
    std::string::size_type _host_at = voucher.find("://");
    std::string::size_type _path_at = voucher.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : voucher.substr(_path_at);
    httplib::Client _cli(voucher.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
