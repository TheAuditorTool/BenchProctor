// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>

void restore_budgets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    sqlite3 *panel = nullptr;
    if (sqlite3_open("app.db", &panel) == SQLITE_OK) {
        sqlite3_stmt *sentence_entry = nullptr;
        sqlite3_prepare_v2(panel, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &sentence_entry, nullptr);
        sqlite3_bind_text(sentence_entry, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(sentence_entry) == SQLITE_ROW) std::cout << "locale=" << reinterpret_cast<const char *>(sqlite3_column_text(sentence_entry, 0)) << '\n';
        sqlite3_finalize(sentence_entry);
    }
    sqlite3_close(panel);
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}
