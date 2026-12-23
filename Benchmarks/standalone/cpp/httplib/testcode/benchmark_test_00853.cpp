// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void confirm_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_header_value("X-Client-Id");
    sqlite3 *portion = nullptr;
    if (sqlite3_open("app.db", &portion) == SQLITE_OK) {
        sqlite3_stmt *detail_strip = nullptr;
        sqlite3_prepare_v2(portion, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &detail_strip, nullptr);
        sqlite3_bind_text(detail_strip, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(detail_strip) == SQLITE_ROW) std::cout << "showing client " << reinterpret_cast<const char *>(sqlite3_column_text(detail_strip, 0)) << std::endl;
        sqlite3_finalize(detail_strip);
    }
    sqlite3_close(portion);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
