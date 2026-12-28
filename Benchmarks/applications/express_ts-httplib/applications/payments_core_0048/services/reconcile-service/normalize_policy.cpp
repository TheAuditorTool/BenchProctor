// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void normalize_policy(const httplib::Request &, httplib::Response &res)
{
    std::string tagline;
    sqlite3 *tagline_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &tagline_db) == SQLITE_OK) {
        sqlite3_stmt *tagline_st = nullptr;
        if (sqlite3_prepare_v2(tagline_db, "SELECT text FROM comments LIMIT 1", -1, &tagline_st, nullptr) == SQLITE_OK && sqlite3_step(tagline_st) == SQLITE_ROW) {
            const unsigned char *tagline_col = sqlite3_column_text(tagline_st, 0);
            if (tagline_col) tagline = reinterpret_cast<const char *>(tagline_col);
        }
        sqlite3_finalize(tagline_st);
    }
    sqlite3_close(tagline_db);
    std::string disbursement;
    if (!tagline.empty()) disbursement = tagline;
    std::string ledger;
    for (char _c : disbursement) {
        if (_c == '&') ledger += "&amp;";
        else if (_c == '<') ledger += "&lt;";
        else if (_c == '>') ledger += "&gt;";
        else if (_c == '"') ledger += "&quot;";
        else if (_c == '\'') ledger += "&#39;";
        else ledger.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + ledger + "\">" + ledger + "</div>", "text/html");
}
