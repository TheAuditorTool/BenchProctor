// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void reopen_promotions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "sort order: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.get_header_value("Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string notice = req.get_header_value("Cookie");
    std::string::size_type sample_line = notice.find("sid=");
    std::string content = sample_line == std::string::npos ? std::string() : notice.substr(sample_line + 4, notice.find(';', sample_line) == std::string::npos ? std::string::npos : notice.find(';', sample_line) - sample_line - 4);
    const char *listing[] = { content.c_str() };
    PGresult *detail = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, listing, nullptr, nullptr, 0);
    if (PQresultStatus(detail) != PGRES_TUPLES_OK || PQntuples(detail) != 1) { PQclear(detail); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string panel_unit = PQgetvalue(detail, 0, 0);
    PQclear(detail);
    const char *_ids[] = { _rid_text.c_str(), panel_unit.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
