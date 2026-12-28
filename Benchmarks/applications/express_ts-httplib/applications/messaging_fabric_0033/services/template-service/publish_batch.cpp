// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", headline.c_str());
    std::string bulletin(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&bulletin[0], bulletin.size() + 1, "%s", headline.c_str());
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(bulletin);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = _named->second;
    std::string::size_type _host_at = excerpt.find("://");
    std::string::size_type _path_at = excerpt.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : excerpt.substr(_path_at);
    httplib::Client _cli(excerpt.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
