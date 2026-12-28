// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

struct SplitRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitRewardsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    sqlite3 *topic = nullptr;
    if (sqlite3_open("app.db", &topic) == SQLITE_OK) {
        sqlite3_stmt *cell_entry = nullptr;
        sqlite3_prepare_v2(topic, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &cell_entry, nullptr);
        sqlite3_bind_text(cell_entry, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(cell_entry) == SQLITE_ROW) std::cout << "client=" << reinterpret_cast<const char *>(sqlite3_column_text(cell_entry, 0)) << '\n';
        sqlite3_finalize(cell_entry);
    }
    sqlite3_close(topic);
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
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
