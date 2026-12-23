// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void compact_manifest(const httplib::Request &, httplib::Response &res)
{
    std::string blurb;
    sqlite3 *blurb_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &blurb_db) == SQLITE_OK) {
        sqlite3_stmt *blurb_st = nullptr;
        if (sqlite3_prepare_v2(blurb_db, "SELECT name FROM users LIMIT 1", -1, &blurb_st, nullptr) == SQLITE_OK && sqlite3_step(blurb_st) == SQLITE_ROW) {
            const unsigned char *blurb_col = sqlite3_column_text(blurb_st, 0);
            if (blurb_col) blurb = reinterpret_cast<const char *>(blurb_col);
        }
        sqlite3_finalize(blurb_st);
    }
    sqlite3_close(blurb_db);
    std::string handshake = cpp_own(blurb);
    std::string persona;
    for (char _c : handshake) {
        if (_c == '&') persona += "&amp;";
        else if (_c == '<') persona += "&lt;";
        else if (_c == '>') persona += "&gt;";
        else if (_c == '"') persona += "&quot;";
        else if (_c == '\'') persona += "&#39;";
        else persona.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + persona + "\">" + persona + "</div>", "text/html");
}
