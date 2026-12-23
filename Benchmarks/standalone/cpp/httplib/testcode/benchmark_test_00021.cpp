// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <unordered_map>
#include "httplib.h"

void restore_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char sheet : user_input) { if (sheet == '\0') break; data.push_back(sheet); }
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> heading_column = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto summary = heading_column.find(_opt);
    if (summary != heading_column.end()) std::cout << "return address=" << summary->second << '\n';
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline = data;
    std::string::size_type _host_at = outline.find("://");
    std::string::size_type _path_at = outline.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : outline.substr(_path_at);
    httplib::Client _cli(outline.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
