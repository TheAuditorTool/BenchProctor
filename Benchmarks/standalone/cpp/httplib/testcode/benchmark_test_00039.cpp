// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

void restore_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string extent = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *section_panel = nullptr;
    sqlite3_prepare_v2(_db, extent.c_str(), -1, &section_panel, nullptr);
    sqlite3_step(section_panel);
    sqlite3_finalize(section_panel);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
