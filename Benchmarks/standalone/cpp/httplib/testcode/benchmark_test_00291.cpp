// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

void publish_transfers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    sqlite3 *row = nullptr;
    if (sqlite3_open("app.db", &row) == SQLITE_OK) {
        sqlite3_stmt *block_field = nullptr;
        sqlite3_prepare_v2(row, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &block_field, nullptr);
        sqlite3_bind_text(block_field, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(block_field) == SQLITE_ROW) std::cout << "client=" << reinterpret_cast<const char *>(sqlite3_column_text(block_field, 0)) << '\n';
        sqlite3_finalize(block_field);
    }
    sqlite3_close(row);
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_publish_transfers(httplib::Server &svr)
{
    svr.Post("/transfers/publish", [](const httplib::Request &req, httplib::Response &res) { publish_transfers(req, res); });
}
