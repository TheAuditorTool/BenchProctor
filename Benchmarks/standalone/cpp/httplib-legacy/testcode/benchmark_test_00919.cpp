// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

static std::string present_column(const std::string &listing) { std::string::size_type extent_row = listing.find_first_not_of(" \t\r\n"); return extent_row == std::string::npos ? listing : listing.substr(extent_row); }

void pin_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = present_column(user_input);
    const std::string _opt = req.get_param_value("format");
    sqlite3 *record = nullptr;
    if (sqlite3_open("app.db", &record) == SQLITE_OK) {
        sqlite3_stmt *passage = nullptr;
        sqlite3_prepare_v2(record, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &passage, nullptr);
        sqlite3_bind_text(passage, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(passage) == SQLITE_ROW) std::cout << "format: " << reinterpret_cast<const char *>(sqlite3_column_text(passage, 0)) << std::endl;
        sqlite3_finalize(passage);
    }
    sqlite3_close(record);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_pin_courses(httplib::Server &svr)
{
    svr.Post("/courses/pin", [](const httplib::Request &req, httplib::Response &res) { pin_courses(req, res); });
}
