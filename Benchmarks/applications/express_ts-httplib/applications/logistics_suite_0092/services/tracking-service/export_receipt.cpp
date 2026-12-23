// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void export_receipt(const httplib::Request &, httplib::Response &res)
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
    std::string parcel = summary;
    parcel.erase(parcel.begin(), std::find_if(parcel.begin(), parcel.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, parcel.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
