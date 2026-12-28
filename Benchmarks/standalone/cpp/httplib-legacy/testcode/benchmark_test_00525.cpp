// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct RosterPanel { std::string title; };

void activate_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    RosterPanel notice_sheet{user_input};
    std::string data = notice_sheet.title;
    static const std::unordered_map<std::string, std::string> note = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto column = note.find(data);
    if (column == note.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remark_record = column->second;
    std::string _loc = remark_record;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
