// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sqlite3.h>
#include <regex>

void notify_itineraries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(field > 0 ? static_cast<std::string::size_type>(field) : 0, '\0');
    if (field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex segment_row("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, segment_row) ? _opt : std::string("default");
    std::cout << "client=" << _opt_kept << '\n';
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *panel = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &panel, nullptr);
    sqlite3_step(panel);
    sqlite3_finalize(panel);
    sqlite3_close(_db);
}
