// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

struct FinalizeOrdersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeOrdersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    sqlite3 *topic = nullptr;
    if (sqlite3_open("app.db", &topic) == SQLITE_OK) {
        sqlite3_stmt *remark_slip = nullptr;
        sqlite3_prepare_v2(topic, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &remark_slip, nullptr);
        sqlite3_bind_text(remark_slip, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(remark_slip) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(remark_slip, 0)) << std::endl;
        sqlite3_finalize(remark_slip);
    }
    sqlite3_close(topic);
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string caption = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + caption + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
