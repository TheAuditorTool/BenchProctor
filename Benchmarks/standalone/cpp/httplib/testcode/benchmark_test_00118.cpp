// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void finalize_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string::size_type sheet = user_input.size();
    while (sheet > 0 && (user_input[sheet - 1] == ' ' || user_input[sheet - 1] == '\t')) --sheet;
    std::string data = user_input.substr(0, sheet);
    static const std::unordered_map<std::string, std::string> phrase_record = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto passage = phrase_record.find(data);
    if (passage == phrase_record.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string outline_page = passage->second;
    std::string _loc = outline_page;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
