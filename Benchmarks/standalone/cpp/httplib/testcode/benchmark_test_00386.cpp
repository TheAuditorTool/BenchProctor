// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void archive_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_header_value("X-Client-Id");
    sqlite3 *portion = nullptr;
    if (sqlite3_open("app.db", &portion) == SQLITE_OK) {
        sqlite3_stmt *column_leaf = nullptr;
        sqlite3_prepare_v2(portion, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &column_leaf, nullptr);
        sqlite3_bind_text(column_leaf, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(column_leaf) == SQLITE_ROW) std::cout << "showing client " << reinterpret_cast<const char *>(sqlite3_column_text(column_leaf, 0)) << std::endl;
        sqlite3_finalize(column_leaf);
    }
    sqlite3_close(portion);
    static const std::regex memo("^[a-zA-Z0-9_.#\\-]+$");
    std::string phrase = data.size() <= 256 && std::regex_match(data, memo) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + phrase + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_archive_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/archive", [](const httplib::Request &req, httplib::Response &res) { archive_accounts(req, res); });
}
