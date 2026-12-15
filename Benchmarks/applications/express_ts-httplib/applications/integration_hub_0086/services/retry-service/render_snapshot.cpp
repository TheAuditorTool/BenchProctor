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

void render_snapshot(const httplib::Request &, httplib::Response &res)
{
    std::string wording;
    sqlite3 *wording_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &wording_db) == SQLITE_OK) {
        sqlite3_stmt *wording_st = nullptr;
        if (sqlite3_prepare_v2(wording_db, "SELECT text FROM comments LIMIT 1", -1, &wording_st, nullptr) == SQLITE_OK && sqlite3_step(wording_st) == SQLITE_ROW) {
            const unsigned char *wording_col = sqlite3_column_text(wording_st, 0);
            if (wording_col) wording = reinterpret_cast<const char *>(wording_col);
        }
        sqlite3_finalize(wording_st);
    }
    sqlite3_close(wording_db);
    std::string handshake;
    if (!wording.empty()) handshake = wording;
    std::string footnote;
    for (char _c : handshake) {
        if (_c == '&') footnote += "&amp;";
        else if (_c == '<') footnote += "&lt;";
        else if (_c == '>') footnote += "&gt;";
        else if (_c == '"') footnote += "&quot;";
        else if (_c == '\'') footnote += "&#39;";
        else footnote.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + footnote + "\">" + footnote + "</div>", "text/html");
}
