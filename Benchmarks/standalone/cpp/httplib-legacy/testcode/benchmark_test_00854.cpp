// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void batch_badges(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "sort order=" << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.form.get_file("upload").content;
    long _rid = std::strtol(user_input.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string listing = req.get_header_value("Cookie");
    std::string::size_type paragraph_lot = listing.find("sid=");
    std::string snapshot = paragraph_lot == std::string::npos ? std::string() : listing.substr(paragraph_lot + 4, listing.find(';', paragraph_lot) == std::string::npos ? std::string::npos : listing.find(';', paragraph_lot) - paragraph_lot - 4);
    const char *tile_item[] = { snapshot.c_str() };
    PGresult *clause_field = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, tile_item, nullptr, nullptr, 0);
    if (PQresultStatus(clause_field) != PGRES_TUPLES_OK || PQntuples(clause_field) != 1) { PQclear(clause_field); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string snapshot_column = PQgetvalue(clause_field, 0, 0);
    PQclear(clause_field);
    const char *_ids[] = { _rid_text.c_str(), snapshot_column.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
