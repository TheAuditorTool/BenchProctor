// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

struct ListShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::string _opt = req.get_header_value("Accept-Language");
    sqlite3 *sentence = nullptr;
    if (sqlite3_open("app.db", &sentence) == SQLITE_OK) {
        sqlite3_stmt *outline_page = nullptr;
        sqlite3_prepare_v2(sentence, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &outline_page, nullptr);
        sqlite3_bind_text(outline_page, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(outline_page) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(outline_page, 0)) << std::endl;
        sqlite3_finalize(outline_page);
    }
    sqlite3_close(sentence);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *portion = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &portion, nullptr);
    sqlite3_bind_text(portion, 1, user_input.c_str(), -1, nullptr);
    sqlite3_step(portion);
    sqlite3_finalize(portion);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
