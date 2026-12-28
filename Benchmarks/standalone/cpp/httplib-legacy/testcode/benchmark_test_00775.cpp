// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void pin_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    static const std::unordered_map<std::string, std::string> clause = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto portion_part = clause.find(data);
    if (portion_part == clause.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string entry_stack = portion_part->second;
    std::string::size_type _host_at = entry_stack.find("://");
    std::string::size_type _path_at = entry_stack.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : entry_stack.substr(_path_at);
    httplib::Client _cli(entry_stack.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
