// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.body;
    std::string verdict;
    if (!snippet.empty()) verdict = snippet;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (verdict.size() > 2048 || !std::regex_match(verdict, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string grievance = verdict;
    std::string::size_type _host_at = grievance.find("://");
    std::string::size_type _path_at = grievance.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : grievance.substr(_path_at);
    httplib::Client _cli(grievance.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
