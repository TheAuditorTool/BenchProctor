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

void resolve_bundle(const httplib::Request &, httplib::Response &res)
{
    std::string subtitle;
    sqlite3 *subtitle_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &subtitle_db) == SQLITE_OK) {
        sqlite3_stmt *subtitle_st = nullptr;
        if (sqlite3_prepare_v2(subtitle_db, "SELECT name FROM users LIMIT 1", -1, &subtitle_st, nullptr) == SQLITE_OK && sqlite3_step(subtitle_st) == SQLITE_ROW) {
            const unsigned char *subtitle_col = sqlite3_column_text(subtitle_st, 0);
            if (subtitle_col) subtitle = reinterpret_cast<const char *>(subtitle_col);
        }
        sqlite3_finalize(subtitle_st);
    }
    sqlite3_close(subtitle_db);
    const int _len = std::snprintf(nullptr, 0, "%s", subtitle.c_str());
    std::string montage(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&montage[0], montage.size() + 1, "%s", subtitle.c_str());
    std::string rendition = montage.size() <= 256 && std::regex_match(montage, std::regex("^(plain|markdown|html|text)$")) ? montage : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + rendition + "\">" + rendition + "</div>", "text/html");
}
