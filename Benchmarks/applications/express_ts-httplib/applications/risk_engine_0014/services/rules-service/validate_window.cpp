// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_window(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("tags", 0);
    std::string::size_type _trim_end = summary.size();
    while (_trim_end > 0 && (summary[_trim_end - 1] == ' ' || summary[_trim_end - 1] == '\t')) --_trim_end;
    std::string grievance = summary.substr(0, _trim_end);
    std::string verdict = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(grievance)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') verdict += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); verdict += _esc; }
    }
    std::string::size_type _host_at = verdict.find("://");
    std::string::size_type _path_at = verdict.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : verdict.substr(_path_at);
    httplib::Client _cli(verdict.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
