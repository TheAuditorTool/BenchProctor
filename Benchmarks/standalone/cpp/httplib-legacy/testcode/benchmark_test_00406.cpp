// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct UnlockDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "showing sort order " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string sample = req.get_header_value("Cookie");
    std::string::size_type entry_column = sample.find("sid=");
    std::string quote = entry_column == std::string::npos ? std::string() : sample.substr(entry_column + 4, sample.find(';', entry_column) == std::string::npos ? std::string::npos : sample.find(';', entry_column) - entry_column - 4);
    const char *content[] = { quote.c_str() };
    PGresult *detail = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, content, nullptr, nullptr, 0);
    if (PQresultStatus(detail) != PGRES_TUPLES_OK || PQntuples(detail) != 1) { PQclear(detail); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string card_strip = PQgetvalue(detail, 0, 0);
    PQclear(detail);
    const char *_ids[] = { _rid_text.c_str(), card_strip.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1 AND owner = $2", 2, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
