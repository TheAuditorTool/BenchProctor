// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void export_header(const httplib::Request &, httplib::Response &res)
{
    std::string note;
    sqlite3 *note_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &note_db) == SQLITE_OK) {
        sqlite3_stmt *note_st = nullptr;
        if (sqlite3_prepare_v2(note_db, "SELECT name FROM users LIMIT 1", -1, &note_st, nullptr) == SQLITE_OK && sqlite3_step(note_st) == SQLITE_ROW) {
            const unsigned char *note_col = sqlite3_column_text(note_st, 0);
            if (note_col) note = reinterpret_cast<const char *>(note_col);
        }
        sqlite3_finalize(note_st);
    }
    sqlite3_close(note_db);
    std::string footnote;
    footnote.reserve(note.size());
    for (char _c : note) { if (_c == '\0') break; footnote.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string phrase = footnote.size() <= 256 && std::regex_match(footnote, _re) ? footnote : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + phrase + "\">" + phrase + "</div>", "text/html");
}
