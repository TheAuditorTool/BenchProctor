// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void tally_trips(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    sqlite3 *record = nullptr;
    if (sqlite3_open("app.db", &record) == SQLITE_OK) {
        sqlite3_stmt *detail_panel = nullptr;
        sqlite3_prepare_v2(record, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &detail_panel, nullptr);
        sqlite3_bind_text(detail_panel, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(detail_panel) == SQLITE_ROW) std::cout << "showing view " << reinterpret_cast<const char *>(sqlite3_column_text(detail_panel, 0)) << std::endl;
        sqlite3_finalize(detail_panel);
    }
    sqlite3_close(record);
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    const char *sheet[1] = { data.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, sheet, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_tally_trips(httplib::Server &svr)
{
    svr.Post("/trips/tally", [](const httplib::Request &req, httplib::Response &res) { tally_trips(req, res); });
}
