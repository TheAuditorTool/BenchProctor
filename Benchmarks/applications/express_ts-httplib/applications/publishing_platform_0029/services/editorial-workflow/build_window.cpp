// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void build_window(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.body;
    std::map<std::string, std::string> _options = {{"value", tagline}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string byline = _options["value"];
    std::string addendum = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(byline)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') addendum += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); addendum += _esc; }
    }
    std::string::size_type _host_at = addendum.find("://");
    std::string::size_type _path_at = addendum.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : addendum.substr(_path_at);
    httplib::Client _cli(addendum.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
