// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>

void activate_prices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    sqlite3 *notice = nullptr;
    if (sqlite3_open("app.db", &notice) == SQLITE_OK) {
        sqlite3_stmt *extent_tile = nullptr;
        sqlite3_prepare_v2(notice, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &extent_tile, nullptr);
        sqlite3_bind_text(extent_tile, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(extent_tile) == SQLITE_ROW) std::cout << "locale=" << reinterpret_cast<const char *>(sqlite3_column_text(extent_tile, 0)) << '\n';
        sqlite3_finalize(extent_tile);
    }
    sqlite3_close(notice);
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex panel("^[a-zA-Z0-9_.#\\-]+$");
    std::string part = data.size() <= 256 && std::regex_match(data, panel) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + part + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}
