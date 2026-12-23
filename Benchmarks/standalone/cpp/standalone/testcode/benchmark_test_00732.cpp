// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>

void schedule_seasons(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex notice("^[a-zA-Z0-9_.#\\-]+$");
    std::string record_part = data.size() <= 256 && std::regex_match(data, notice) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + record_part + "'";
    sqlite3_stmt *strip = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &strip, nullptr);
    sqlite3_step(strip);
    sqlite3_finalize(strip);
    sqlite3_close(_db);
}
