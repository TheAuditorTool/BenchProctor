// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void audit_report(const httplib::Request &, httplib::Response &res)
{
    std::string headline;
    sqlite3 *headline_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &headline_db) == SQLITE_OK) {
        sqlite3_stmt *headline_st = nullptr;
        if (sqlite3_prepare_v2(headline_db, "SELECT text FROM comments LIMIT 1", -1, &headline_st, nullptr) == SQLITE_OK && sqlite3_step(headline_st) == SQLITE_ROW) {
            const unsigned char *headline_col = sqlite3_column_text(headline_st, 0);
            if (headline_col) headline = reinterpret_cast<const char *>(headline_col);
        }
        sqlite3_finalize(headline_st);
    }
    sqlite3_close(headline_db);
    std::string verdict = headline;
    verdict.erase(verdict.begin(), std::find_if(verdict.begin(), verdict.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string grievance = std::string("/var/app/data/") + std::filesystem::path(verdict).filename().string();
    res.set_file_content(grievance);
}
