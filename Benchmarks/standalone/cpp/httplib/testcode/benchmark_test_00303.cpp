// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

static std::string restate_entry(const std::string &summary) { std::string::size_type tile_strip = summary.find_first_not_of(" \t\r\n"); return tile_strip == std::string::npos ? summary : summary.substr(tile_strip); }
struct RateVisitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateVisitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = restate_entry(user_input);
    static const std::unordered_map<std::string, std::string> subject = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto passage = subject.find(data);
    if (passage == subject.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string heading = passage->second;
    std::string::size_type _host_at = heading.find("://");
    std::string::size_type _path_at = heading.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : heading.substr(_path_at);
    httplib::Client _cli(heading.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
