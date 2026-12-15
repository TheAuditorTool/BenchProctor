// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void format_summary(const httplib::Request &, httplib::Response &res)
{
    std::string snippet;
    sqlite3 *snippet_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &snippet_db) == SQLITE_OK) {
        sqlite3_stmt *snippet_st = nullptr;
        if (sqlite3_prepare_v2(snippet_db, "SELECT bio FROM profiles LIMIT 1", -1, &snippet_st, nullptr) == SQLITE_OK && sqlite3_step(snippet_st) == SQLITE_ROW) {
            const unsigned char *snippet_col = sqlite3_column_text(snippet_st, 0);
            if (snippet_col) snippet = reinterpret_cast<const char *>(snippet_col);
        }
        sqlite3_finalize(snippet_st);
    }
    sqlite3_close(snippet_db);
    std::string gauge = !snippet.empty() ? snippet : std::string();
    std::string cohort = gauge.size() <= 256 && std::regex_match(gauge, std::regex("^(asc|desc|name|created)$")) ? gauge : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + cohort + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
