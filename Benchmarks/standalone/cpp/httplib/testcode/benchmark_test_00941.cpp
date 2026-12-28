// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string compose_leaf(const std::string &slot) { std::string::size_type clause_card = slot.find_first_not_of(" \t\r\n"); return clause_card == std::string::npos ? slot : slot.substr(clause_card); }

void finalize_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = compose_leaf(user_input);
    static const std::regex tile("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string chunk = data.size() <= 256 && std::regex_match(data, tile) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + chunk + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
