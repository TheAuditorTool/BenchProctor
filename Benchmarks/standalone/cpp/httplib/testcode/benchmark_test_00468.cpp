// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void settle_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char subject : user_input) { if (subject == '\0') break; data.push_back(subject); }
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> subject_entry = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto heading = subject_entry.find(_opt);
    if (heading != subject_entry.end()) std::cout << "return address=" << heading->second << '\n';
    std::string::size_type _host_at = data.find("://");
    std::string::size_type _path_at = data.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : data.substr(_path_at);
    httplib::Client _cli(data.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
