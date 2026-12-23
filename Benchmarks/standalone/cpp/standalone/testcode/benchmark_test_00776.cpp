// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>

void activate_listings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int part = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(part > 0 ? static_cast<std::string::size_type>(part) : 0, '\0');
    if (part > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex heading_item("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, heading_item) ? _opt : std::string("default");
    std::cout << "client=" << _opt_kept << '\n';
    std::string panel = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + panel + "'";
    sqlite3_stmt *notice = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &notice, nullptr);
    sqlite3_step(notice);
    sqlite3_finalize(notice);
    sqlite3_close(_db);
}
