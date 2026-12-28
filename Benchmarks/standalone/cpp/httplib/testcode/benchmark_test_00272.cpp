// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include "httplib.h"

void create_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int passage_extent = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(passage_extent > 0 ? static_cast<std::string::size_type>(passage_extent) : 0, '\0');
    if (passage_extent > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::unordered_map<std::string, std::string> listing_line = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto quote_batch = listing_line.find(data);
    if (quote_batch == listing_line.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string title_record = quote_batch->second;
    std::string _loc = title_record;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
