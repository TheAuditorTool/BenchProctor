// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_flag(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Referer");
    std::string handshake;
    for (std::string::size_type _i = 0; _i < subtitle.size(); ++_i) {
        if (subtitle[_i] == '%' && _i + 2 < subtitle.size()) {
            handshake.push_back((char)std::strtol(subtitle.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { handshake.push_back(subtitle[_i]); }
    }
    std::string persona = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(handshake)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') persona += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); persona += _esc; }
    }
    std::string::size_type _host_at = persona.find("://");
    std::string::size_type _path_at = persona.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : persona.substr(_path_at);
    httplib::Client _cli(persona.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
