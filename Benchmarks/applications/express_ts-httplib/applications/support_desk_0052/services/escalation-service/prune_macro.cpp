// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void prune_macro(const httplib::Request &, httplib::Response &res)
{
    std::string blurb;
    sqlite3 *blurb_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &blurb_db) == SQLITE_OK) {
        sqlite3_stmt *blurb_st = nullptr;
        if (sqlite3_prepare_v2(blurb_db, "SELECT text FROM comments LIMIT 1", -1, &blurb_st, nullptr) == SQLITE_OK && sqlite3_step(blurb_st) == SQLITE_ROW) {
            const unsigned char *blurb_col = sqlite3_column_text(blurb_st, 0);
            if (blurb_col) blurb = reinterpret_cast<const char *>(blurb_col);
        }
        sqlite3_finalize(blurb_st);
    }
    sqlite3_close(blurb_db);
    std::string inquiry = !blurb.empty() ? blurb : std::string();
    std::string grievance;
    for (char _c : inquiry) {
        if (_c == '&') grievance += "&amp;";
        else if (_c == '<') grievance += "&lt;";
        else if (_c == '>') grievance += "&gt;";
        else if (_c == '"') grievance += "&quot;";
        else if (_c == '\'') grievance += "&#39;";
        else grievance.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, grievance);
        _at += grievance.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
