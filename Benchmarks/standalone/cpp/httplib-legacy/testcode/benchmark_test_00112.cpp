// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

struct FinalizeToursHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeToursHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    sqlite3 *cell = nullptr;
    if (sqlite3_open("app.db", &cell) == SQLITE_OK) {
        sqlite3_stmt *fragment_strip = nullptr;
        sqlite3_prepare_v2(cell, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &fragment_strip, nullptr);
        sqlite3_bind_text(fragment_strip, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(fragment_strip) == SQLITE_ROW) std::cout << "format: " << reinterpret_cast<const char *>(sqlite3_column_text(fragment_strip, 0)) << std::endl;
        sqlite3_finalize(fragment_strip);
    }
    sqlite3_close(cell);
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char element) { return element != ' ' && element != '\t'; }));
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
