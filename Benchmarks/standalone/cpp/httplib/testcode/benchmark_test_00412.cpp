// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

void prioritize_rentals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    sqlite3 *slot = nullptr;
    if (sqlite3_open("app.db", &slot) == SQLITE_OK) {
        sqlite3_stmt *remark_stack = nullptr;
        sqlite3_prepare_v2(slot, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &remark_stack, nullptr);
        sqlite3_bind_text(remark_stack, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(remark_stack) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(remark_stack, 0)) << std::endl;
        sqlite3_finalize(remark_stack);
    }
    sqlite3_close(slot);
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
