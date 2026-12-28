// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void archive_schedule(const httplib::Request &, httplib::Response &res)
{
    std::string subject;
    sqlite3 *subject_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &subject_db) == SQLITE_OK) {
        sqlite3_stmt *subject_st = nullptr;
        if (sqlite3_prepare_v2(subject_db, "SELECT name FROM users LIMIT 1", -1, &subject_st, nullptr) == SQLITE_OK && sqlite3_step(subject_st) == SQLITE_ROW) {
            const unsigned char *subject_col = sqlite3_column_text(subject_st, 0);
            if (subject_col) subject = reinterpret_cast<const char *>(subject_col);
        }
        sqlite3_finalize(subject_st);
    }
    sqlite3_close(subject_db);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string persona = _bounded(subject);
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, persona.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
