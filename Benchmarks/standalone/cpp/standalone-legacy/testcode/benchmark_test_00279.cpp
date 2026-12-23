// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>

void rate_plans(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    sqlite3 *excerpt = nullptr;
    if (sqlite3_open("app.db", &excerpt) == SQLITE_OK) {
        sqlite3_stmt *content_group = nullptr;
        sqlite3_prepare_v2(excerpt, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &content_group, nullptr);
        sqlite3_bind_text(content_group, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(content_group) == SQLITE_ROW) std::cout << "view=" << reinterpret_cast<const char *>(sqlite3_column_text(content_group, 0)) << '\n';
        sqlite3_finalize(content_group);
    }
    sqlite3_close(excerpt);
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::string::size_type snapshot = 1048576;
    auto column = [snapshot](const std::string &record) { return record.size() > snapshot ? record.substr(0, snapshot) : record; };
    std::string data = column(user_input);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}
