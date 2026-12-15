// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include "httplib.h"

struct TransferCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferCartsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::string arg = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(data)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') arg += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); arg += _esc; }
    }
    std::string::size_type _host_at = arg.find("://");
    std::string::size_type _path_at = arg.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : arg.substr(_path_at);
    httplib::Client _cli(arg.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
