// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void resolve_index(const httplib::Request &, httplib::Response &res)
{
    std::string footnote;
    sqlite3 *footnote_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &footnote_db) == SQLITE_OK) {
        sqlite3_stmt *footnote_st = nullptr;
        if (sqlite3_prepare_v2(footnote_db, "SELECT text FROM comments LIMIT 1", -1, &footnote_st, nullptr) == SQLITE_OK && sqlite3_step(footnote_st) == SQLITE_ROW) {
            const unsigned char *footnote_col = sqlite3_column_text(footnote_st, 0);
            if (footnote_col) footnote = reinterpret_cast<const char *>(footnote_col);
        }
        sqlite3_finalize(footnote_st);
    }
    sqlite3_close(footnote_db);
    const int _len = std::snprintf(nullptr, 0, "%s", footnote.c_str());
    std::string consignment(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&consignment[0], consignment.size() + 1, "%s", footnote.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + parcel + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
