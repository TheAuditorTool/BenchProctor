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

void format_comment(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("X-Tag", "", 0);
    HeldValue _held(blurb);
    const ValueSource &_vs = _held;
    std::string wording = _vs.get();
    std::string note = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(wording)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') note += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); note += _esc; }
    }
    std::string::size_type _host_at = note.find("://");
    std::string::size_type _path_at = note.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : note.substr(_path_at);
    httplib::Client _cli(note.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
