// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

void activate_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_header_value("X-Client-Id");
    sqlite3 *element = nullptr;
    if (sqlite3_open("app.db", &element) == SQLITE_OK) {
        sqlite3_stmt *record_piece = nullptr;
        sqlite3_prepare_v2(element, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &record_piece, nullptr);
        sqlite3_bind_text(record_piece, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(record_piece) == SQLITE_ROW) std::cout << "client=" << reinterpret_cast<const char *>(sqlite3_column_text(record_piece, 0)) << '\n';
        sqlite3_finalize(record_piece);
    }
    sqlite3_close(element);
    std::string segment = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + segment + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_activate_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/activate/(.+)", [](const httplib::Request &req, httplib::Response &res) { activate_coupons(req, res); });
}
