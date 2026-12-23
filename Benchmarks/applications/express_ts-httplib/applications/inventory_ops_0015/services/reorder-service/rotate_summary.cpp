// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("Referer");
    std::string backorder = snippet;
    backorder.erase(std::remove(backorder.begin(), backorder.end(), '\0'), backorder.end());
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (backorder.size() > 2048 || !std::regex_match(backorder, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string restock = backorder;
    std::string::size_type _host_at = restock.find("://");
    std::string::size_type _path_at = restock.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : restock.substr(_path_at);
    httplib::Client _cli(restock.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
