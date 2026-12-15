// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_macro(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Custom-Header");
    std::string grievance;
    grievance.reserve(passage.size());
    for (char _c : passage) { if (_c == '\0') break; grievance.push_back(_c); }
    std::string::size_type _host_at = grievance.find("://");
    std::string::size_type _path_at = grievance.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : grievance.substr(_path_at);
    httplib::Client _cli(grievance.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
