// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

struct PlanVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PlanVehiclesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type piece = 0; piece < user_input.size(); ++piece) {
        if (user_input[piece] == '%' && piece + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(piece + 1, 2).c_str(), nullptr, 16));
            piece += 2;
        } else { data.push_back(user_input[piece]); }
    }
    std::string note_slip = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + note_slip + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
