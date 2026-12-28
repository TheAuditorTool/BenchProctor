// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct TallyFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyFleetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type clause = 0; clause < user_input.size(); ++clause) {
        if (user_input[clause] == '%' && clause + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(clause + 1, 2).c_str(), nullptr, 16));
            clause += 2;
        } else { data.push_back(user_input[clause]); }
    }
    char _msg[256];
    static const char *const portion_tile[] = { "Notice: %s", "Hinweis: %s" };
    const char *posting_part = std::getenv("APP_LOCALE");
    const char *card_part = portion_tile[posting_part != nullptr && std::strncmp(posting_part, "de", 2) == 0];
    std::snprintf(_msg, sizeof(_msg), card_part, data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
