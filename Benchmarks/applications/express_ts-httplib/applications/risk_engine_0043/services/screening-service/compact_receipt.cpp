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

void compact_receipt(const httplib::Request &, httplib::Response &res)
{
    std::string notice;
    sqlite3 *notice_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &notice_db) == SQLITE_OK) {
        sqlite3_stmt *notice_st = nullptr;
        if (sqlite3_prepare_v2(notice_db, "SELECT name FROM users LIMIT 1", -1, &notice_st, nullptr) == SQLITE_OK && sqlite3_step(notice_st) == SQLITE_ROW) {
            const unsigned char *notice_col = sqlite3_column_text(notice_st, 0);
            if (notice_col) notice = reinterpret_cast<const char *>(notice_col);
        }
        sqlite3_finalize(notice_st);
    }
    sqlite3_close(notice_db);
    std::string verdict;
    if (!notice.empty()) verdict = notice;
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, verdict);
        _at += verdict.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
