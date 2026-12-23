// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string restate_stack(const std::string &passage) { std::string::size_type excerpt_slip = passage.find_first_not_of(" \t\r\n"); return excerpt_slip == std::string::npos ? passage : passage.substr(excerpt_slip); }
struct MergePayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergePayoutsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = restate_stack(user_input);
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
