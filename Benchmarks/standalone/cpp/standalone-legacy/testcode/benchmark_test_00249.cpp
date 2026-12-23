// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>

void restore_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    sqlite3 *snapshot = nullptr;
    if (sqlite3_open("app.db", &snapshot) == SQLITE_OK) {
        sqlite3_stmt *fragment_row = nullptr;
        sqlite3_prepare_v2(snapshot, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &fragment_row, nullptr);
        sqlite3_bind_text(fragment_row, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(fragment_row) == SQLITE_ROW) std::cout << "showing format " << reinterpret_cast<const char *>(sqlite3_column_text(fragment_row, 0)) << std::endl;
        sqlite3_finalize(fragment_row);
    }
    sqlite3_close(snapshot);
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}
