// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void export_dunning(const httplib::Request &, httplib::Response &res)
{
    std::string paragraph;
    sqlite3 *paragraph_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &paragraph_db) == SQLITE_OK) {
        sqlite3_stmt *paragraph_st = nullptr;
        if (sqlite3_prepare_v2(paragraph_db, "SELECT bio FROM profiles LIMIT 1", -1, &paragraph_st, nullptr) == SQLITE_OK && sqlite3_step(paragraph_st) == SQLITE_ROW) {
            const unsigned char *paragraph_col = sqlite3_column_text(paragraph_st, 0);
            if (paragraph_col) paragraph = reinterpret_cast<const char *>(paragraph_col);
        }
        sqlite3_finalize(paragraph_st);
    }
    sqlite3_close(paragraph_db);
    std::string remittance;
    if (!paragraph.empty()) remittance = paragraph;
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, remittance.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
