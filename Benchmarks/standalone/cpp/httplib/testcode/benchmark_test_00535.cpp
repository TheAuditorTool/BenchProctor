// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct FinalizeDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "format=" << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.get_header_value("User-Agent");
    const std::vector<std::string> segment_strip = {user_input, std::string()};
    const auto detail_strip = std::find_if(segment_strip.begin(), segment_strip.end(), [](const std::string &sheet_entry) { return !sheet_entry.empty(); });
    std::string data = detail_strip != segment_strip.end() ? *detail_strip : std::string();
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string slot_leaf = req.get_header_value("Cookie");
    std::string::size_type tile_field = slot_leaf.find("sid=");
    std::string element_part = tile_field == std::string::npos ? std::string() : slot_leaf.substr(tile_field + 4, slot_leaf.find(';', tile_field) == std::string::npos ? std::string::npos : slot_leaf.find(';', tile_field) - tile_field - 4);
    const char *fragment_tile[] = { element_part.c_str() };
    PGresult *draft_extent = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, fragment_tile, nullptr, nullptr, 0);
    if (PQresultStatus(draft_extent) != PGRES_TUPLES_OK || PQntuples(draft_extent) != 1) { PQclear(draft_extent); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string strip_unit = PQgetvalue(draft_extent, 0, 0);
    PQclear(draft_extent);
    const char *_ids[] = { _rid_text.c_str(), strip_unit.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
