// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void validate_record(const httplib::Request &, httplib::Response &res)
{
    std::string summary;
    sqlite3 *summary_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &summary_db) == SQLITE_OK) {
        sqlite3_stmt *summary_st = nullptr;
        if (sqlite3_prepare_v2(summary_db, "SELECT bio FROM profiles LIMIT 1", -1, &summary_st, nullptr) == SQLITE_OK && sqlite3_step(summary_st) == SQLITE_ROW) {
            const unsigned char *summary_col = sqlite3_column_text(summary_st, 0);
            if (summary_col) summary = reinterpret_cast<const char *>(summary_col);
        }
        sqlite3_finalize(summary_st);
    }
    sqlite3_close(summary_db);
    std::string grievance = summary;
    grievance.erase(std::remove(grievance.begin(), grievance.end(), '\0'), grievance.end());
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + grievance + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
