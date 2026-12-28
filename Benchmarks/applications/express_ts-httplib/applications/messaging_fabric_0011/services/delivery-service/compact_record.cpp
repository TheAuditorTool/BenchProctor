// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void compact_record(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Tag", "", 0);
    HeldValue _held(headline);
    const ValueSource &_vs = _held;
    std::string bulletin = _vs.get();
    std::string excerpt = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(bulletin)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') excerpt += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); excerpt += _esc; }
    }
    std::string::size_type _host_at = excerpt.find("://");
    std::string::size_type _path_at = excerpt.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : excerpt.substr(_path_at);
    httplib::Client _cli(excerpt.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
