// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void reassign_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string::size_type sample_piece = user_input.size();
    while (sample_piece > 0 && (user_input[sample_piece - 1] == ' ' || user_input[sample_piece - 1] == '\t')) --sample_piece;
    std::string data = user_input.substr(0, sample_piece);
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
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string subject = req.get_header_value("Cookie");
    std::string::size_type excerpt_extent = subject.find("sid=");
    std::string cell_lot = excerpt_extent == std::string::npos ? std::string() : subject.substr(excerpt_extent + 4, subject.find(';', excerpt_extent) == std::string::npos ? std::string::npos : subject.find(';', excerpt_extent) - excerpt_extent - 4);
    const char *element_unit[] = { cell_lot.c_str() };
    PGresult *sentence_block = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, element_unit, nullptr, nullptr, 0);
    if (PQresultStatus(sentence_block) != PGRES_TUPLES_OK || PQntuples(sentence_block) != 1) { PQclear(sentence_block); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string quote_panel = PQgetvalue(sentence_block, 0, 0);
    PQclear(sentence_block);
    const char *_ids[] = { _rid_text.c_str(), quote_panel.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1 AND owner = $2", 2, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
