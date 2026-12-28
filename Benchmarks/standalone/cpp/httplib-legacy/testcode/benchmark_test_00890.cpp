// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void rate_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type title = 1048576;
    auto extent_card = [title](const std::string &note) { return note.size() > title ? note.substr(0, title) : note; };
    std::string data = extent_card(user_input);
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string record = data;
    std::string _loc = record;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
