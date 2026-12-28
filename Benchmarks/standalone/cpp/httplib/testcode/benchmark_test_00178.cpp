// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <map>
#include "httplib.h"

struct ExtendRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const auto item_block = paragraph.find("value");
    std::string data = item_block != paragraph.end() ? item_block->second : std::string();
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string strip = data;
    std::string::size_type _host_at = strip.find("://");
    std::string::size_type _path_at = strip.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : strip.substr(_path_at);
    httplib::Client _cli(strip.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
