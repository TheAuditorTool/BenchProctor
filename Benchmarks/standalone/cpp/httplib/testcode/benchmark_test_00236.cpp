// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

void list_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *slot = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &slot, nullptr);
    sqlite3_bind_text(slot, 1, data.c_str(), -1, nullptr);
    sqlite3_step(slot);
    sqlite3_finalize(slot);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
