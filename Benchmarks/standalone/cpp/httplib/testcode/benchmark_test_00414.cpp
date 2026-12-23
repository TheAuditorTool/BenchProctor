// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

struct PauseTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type portion = 0; portion < user_input.size(); ++portion) {
        if (user_input[portion] == '%' && portion + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(portion + 1, 2).c_str(), nullptr, 16));
            portion += 2;
        } else { data.push_back(user_input[portion]); }
    }
    std::string draft_field = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + draft_field + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
