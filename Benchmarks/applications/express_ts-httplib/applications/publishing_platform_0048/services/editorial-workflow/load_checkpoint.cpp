// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Origin");
    std::string addendum = phrase;
    addendum.erase(addendum.begin(), std::find_if(addendum.begin(), addendum.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string byline = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(addendum)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') byline += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); byline += _esc; }
    }
    std::string::size_type _host_at = byline.find("://");
    std::string::size_type _path_at = byline.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : byline.substr(_path_at);
    httplib::Client _cli(byline.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
