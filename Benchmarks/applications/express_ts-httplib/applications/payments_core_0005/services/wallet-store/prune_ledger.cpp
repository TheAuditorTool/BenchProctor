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

void prune_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("Authorization");
    const int _len = std::snprintf(nullptr, 0, "%s", transcript.c_str());
    std::string disbursement(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&disbursement[0], disbursement.size() + 1, "%s", transcript.c_str());
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(disbursement);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remittance = _named->second;
    std::string::size_type _host_at = remittance.find("://");
    std::string::size_type _path_at = remittance.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : remittance.substr(_path_at);
    httplib::Client _cli(remittance.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
