// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void enrich_bundle(const httplib::Request &, httplib::Response &res)
{
    std::string heading;
    sqlite3 *heading_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &heading_db) == SQLITE_OK) {
        sqlite3_stmt *heading_st = nullptr;
        if (sqlite3_prepare_v2(heading_db, "SELECT text FROM comments LIMIT 1", -1, &heading_st, nullptr) == SQLITE_OK && sqlite3_step(heading_st) == SQLITE_ROW) {
            const unsigned char *heading_col = sqlite3_column_text(heading_st, 0);
            if (heading_col) heading = reinterpret_cast<const char *>(heading_col);
        }
        sqlite3_finalize(heading_st);
    }
    sqlite3_close(heading_db);
    std::string preface = heading.size() <= 256 && std::regex_match(heading, std::regex("^(asc|desc|name|created)$")) ? heading : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + preface + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
