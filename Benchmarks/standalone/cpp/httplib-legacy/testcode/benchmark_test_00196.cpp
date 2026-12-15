// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void submit_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(user_input);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = _named->second;
    std::string::size_type _host_at = arg.find("://");
    std::string::size_type _path_at = arg.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : arg.substr(_path_at);
    httplib::Client _cli(arg.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
