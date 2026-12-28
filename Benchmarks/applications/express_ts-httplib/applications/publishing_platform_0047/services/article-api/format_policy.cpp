// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void format_policy(const httplib::Request &, httplib::Response &res)
{
    std::string synopsis;
    sqlite3 *synopsis_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &synopsis_db) == SQLITE_OK) {
        sqlite3_stmt *synopsis_st = nullptr;
        if (sqlite3_prepare_v2(synopsis_db, "SELECT name FROM users LIMIT 1", -1, &synopsis_st, nullptr) == SQLITE_OK && sqlite3_step(synopsis_st) == SQLITE_ROW) {
            const unsigned char *synopsis_col = sqlite3_column_text(synopsis_st, 0);
            if (synopsis_col) synopsis = reinterpret_cast<const char *>(synopsis_col);
        }
        sqlite3_finalize(synopsis_st);
    }
    sqlite3_close(synopsis_db);
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + synopsis + "\">" + synopsis + "</div>", "text/html");
}
