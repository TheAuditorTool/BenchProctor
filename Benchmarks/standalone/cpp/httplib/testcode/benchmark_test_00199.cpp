// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void estimate_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "locale: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    long _rid = std::strtol(user_input.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string section = req.get_header_value("Cookie");
    std::string::size_type title_record = section.find("sid=");
    std::string sheet_card = title_record == std::string::npos ? std::string() : section.substr(title_record + 4, section.find(';', title_record) == std::string::npos ? std::string::npos : section.find(';', title_record) - title_record - 4);
    const char *slot_item[] = { sheet_card.c_str() };
    PGresult *heading_piece = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, slot_item, nullptr, nullptr, 0);
    if (PQresultStatus(heading_piece) != PGRES_TUPLES_OK || PQntuples(heading_piece) != 1) { PQclear(heading_piece); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string chunk_leaf = PQgetvalue(heading_piece, 0, 0);
    PQclear(heading_piece);
    const char *_ids[] = { _rid_text.c_str(), chunk_leaf.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1 AND owner = $2", 2, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
