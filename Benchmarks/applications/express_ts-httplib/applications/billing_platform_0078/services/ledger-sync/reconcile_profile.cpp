// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void reconcile_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("Origin");
    const std::map<std::string, std::string> _lookup = {{"value", passage}};
    const auto _found_value = _lookup.find("value");
    std::string arrears = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string dunning = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(arrears)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') dunning += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); dunning += _esc; }
    }
    std::string::size_type _host_at = dunning.find("://");
    std::string::size_type _path_at = dunning.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : dunning.substr(_path_at);
    httplib::Client _cli(dunning.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
