// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>

void show_contacts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    sqlite3 *excerpt = nullptr;
    if (sqlite3_open("app.db", &excerpt) == SQLITE_OK) {
        sqlite3_stmt *title_column = nullptr;
        sqlite3_prepare_v2(excerpt, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &title_column, nullptr);
        sqlite3_bind_text(title_column, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(title_column) == SQLITE_ROW) std::cout << "showing format " << reinterpret_cast<const char *>(sqlite3_column_text(title_column, 0)) << std::endl;
        sqlite3_finalize(title_column);
    }
    sqlite3_close(excerpt);
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
}
