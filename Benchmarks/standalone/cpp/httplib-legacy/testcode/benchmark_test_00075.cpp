// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void rank_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::string::size_type sentence = 1048576;
    auto portion_slip = [sentence](const std::string &passage) { return passage.size() > sentence ? passage.substr(0, sentence) : passage; };
    std::string data = portion_slip(user_input);
    static const std::regex listing("^[a-zA-Z0-9_.#\\-]+$");
    std::string sheet = data.size() <= 256 && std::regex_match(data, listing) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + sheet + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
