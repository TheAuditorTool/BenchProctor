// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct LogbookPanel { std::string memo; };

void rank_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    LogbookPanel piece_column{user_input};
    std::string data = piece_column.memo;
    static const std::unordered_map<std::string, std::string> subject = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto row_line = subject.find(data);
    if (row_line == subject.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string piece_slip = row_line->second;
    std::string _loc = piece_slip;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
