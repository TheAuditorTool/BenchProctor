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

void format_batch(const httplib::Request &, httplib::Response &res)
{
    std::string notice;
    sqlite3 *notice_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &notice_db) == SQLITE_OK) {
        sqlite3_stmt *notice_st = nullptr;
        if (sqlite3_prepare_v2(notice_db, "SELECT text FROM comments LIMIT 1", -1, &notice_st, nullptr) == SQLITE_OK && sqlite3_step(notice_st) == SQLITE_ROW) {
            const unsigned char *notice_col = sqlite3_column_text(notice_st, 0);
            if (notice_col) notice = reinterpret_cast<const char *>(notice_col);
        }
        sqlite3_finalize(notice_st);
    }
    sqlite3_close(notice_db);
    std::string byline = notice.size() <= 256 && std::regex_match(notice, std::regex("^(asc|desc|name|created)$")) ? notice : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + byline + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
