// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void tally_deposits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "client=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string item = "\"value\":\"";
    const std::string::size_type column_extent = user_input.find(item);
    if (!user_input.empty() && user_input[0] == '{' && column_extent != std::string::npos) {
        data.clear();
        for (std::string::size_type chunk = column_extent + item.size(); chunk < user_input.size() && user_input[chunk] != '"'; ++chunk) {
            char panel = user_input[chunk];
            if (panel == '\\' && chunk + 1 < user_input.size()) {
                panel = user_input[++chunk];
                panel = panel == 'n' ? '\n' : panel == 't' ? '\t' : panel == 'r' ? '\r' : panel;
            }
            data.push_back(panel);
        }
    }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}

void register_tally_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/tally", [](const httplib::Request &req, httplib::Response &res) { tally_deposits(req, res); });
}
