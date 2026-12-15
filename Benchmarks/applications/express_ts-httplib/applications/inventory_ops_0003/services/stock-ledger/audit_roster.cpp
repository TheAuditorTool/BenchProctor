// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void audit_roster(const httplib::Request &, httplib::Response &res)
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
    std::string restock = !notice.empty() ? notice : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string backorder = restock.size() <= 256 && std::regex_match(restock, _re) ? restock : std::string("default");
    std::string _path = std::string("/var/app/data/") + backorder;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
