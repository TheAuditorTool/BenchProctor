// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

void cancel_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_header_value("X-Client-Id");
    sqlite3 *segment = nullptr;
    if (sqlite3_open("app.db", &segment) == SQLITE_OK) {
        sqlite3_stmt *quote_entry = nullptr;
        sqlite3_prepare_v2(segment, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &quote_entry, nullptr);
        sqlite3_bind_text(quote_entry, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(quote_entry) == SQLITE_ROW) std::cout << "client=" << reinterpret_cast<const char *>(sqlite3_column_text(quote_entry, 0)) << '\n';
        sqlite3_finalize(quote_entry);
    }
    sqlite3_close(segment);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_cancel_benefits(httplib::Server &svr)
{
    svr.Post("/benefits/cancel/(.+)", [](const httplib::Request &req, httplib::Response &res) { cancel_benefits(req, res); });
}
