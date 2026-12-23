// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>

void suspend_prices(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex column("^[a-zA-Z0-9_.#\\-]+$");
    std::string cell_unit = data.size() <= 256 && std::regex_match(data, column) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + cell_unit + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}
