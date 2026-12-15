// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void audit_mandate(const httplib::Request &, httplib::Response &res)
{
    std::string headline;
    sqlite3 *headline_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &headline_db) == SQLITE_OK) {
        sqlite3_stmt *headline_st = nullptr;
        if (sqlite3_prepare_v2(headline_db, "SELECT bio FROM profiles LIMIT 1", -1, &headline_st, nullptr) == SQLITE_OK && sqlite3_step(headline_st) == SQLITE_ROW) {
            const unsigned char *headline_col = sqlite3_column_text(headline_st, 0);
            if (headline_col) headline = reinterpret_cast<const char *>(headline_col);
        }
        sqlite3_finalize(headline_st);
    }
    sqlite3_close(headline_db);
    std::string disbursement;
    disbursement.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; disbursement.push_back(_c); }
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + disbursement + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
