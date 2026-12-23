// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include <sqlite3.h>
#include "httplib.h"

void archive_syndication(const httplib::Request &, httplib::Response &res)
{
    std::string summary;
    sqlite3 *summary_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &summary_db) == SQLITE_OK) {
        sqlite3_stmt *summary_st = nullptr;
        if (sqlite3_prepare_v2(summary_db, "SELECT name FROM users LIMIT 1", -1, &summary_st, nullptr) == SQLITE_OK && sqlite3_step(summary_st) == SQLITE_ROW) {
            const unsigned char *summary_col = sqlite3_column_text(summary_st, 0);
            if (summary_col) summary = reinterpret_cast<const char *>(summary_col);
        }
        sqlite3_finalize(summary_st);
    }
    sqlite3_close(summary_db);
    std::string addendum;
    addendum.reserve(summary.size());
    for (char _c : summary) { if (_c == '\0') break; addendum.push_back(_c); }
    std::string _joined = std::string("/var/app/data/") + addendum;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string byline = _resolved;
    if (FILE *_f = std::fopen(byline.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
