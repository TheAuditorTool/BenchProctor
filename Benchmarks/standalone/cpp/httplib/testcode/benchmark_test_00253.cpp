// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <regex>
#include <map>
#include "httplib.h"

struct FinalizeTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeTicketsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::map<std::string, std::string> outline = {{"value", user_input}};
    const auto portion_row = outline.find("value");
    std::string data = portion_row != outline.end() ? portion_row->second : std::string();
    static const std::regex slot("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, slot)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string fragment = data;
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", fragment.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
