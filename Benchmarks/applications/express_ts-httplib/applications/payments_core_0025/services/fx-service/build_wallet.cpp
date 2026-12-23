// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Accept");
    std::string ledger;
    ledger.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; ledger.push_back(_c); }
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "http://api.internal.example.com/status"}, {"catalog", "http://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(ledger);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remittance = _named->second;
    std::string::size_type _host_at = remittance.find("://");
    std::string::size_type _path_at = remittance.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : remittance.substr(_path_at);
    httplib::Client _cli(remittance.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
