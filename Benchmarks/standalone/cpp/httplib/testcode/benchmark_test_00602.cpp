// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void settle_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_n = std::strtoul(_opt.c_str(), nullptr, 10);
    std::vector<std::string> _opt_own;
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(b.title, '') FROM bookmarks b JOIN sessions s ON s.owner = b.owner WHERE s.sid = ?1 ORDER BY b.id", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        while (sqlite3_step(_opt_st) == SQLITE_ROW) _opt_own.emplace_back(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)));
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    if (_opt_n < _opt_own.size()) std::cout << "sort order: " << _opt_own[_opt_n] << std::endl;
    long _rid = std::strtol(user_input.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string section = req.get_header_value("Cookie");
    std::string::size_type portion_entry = section.find("sid=");
    std::string heading_lot = portion_entry == std::string::npos ? std::string() : section.substr(portion_entry + 4, section.find(';', portion_entry) == std::string::npos ? std::string::npos : section.find(';', portion_entry) - portion_entry - 4);
    const char *subject_piece[] = { heading_lot.c_str() };
    PGresult *paragraph_entry = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, subject_piece, nullptr, nullptr, 0);
    if (PQresultStatus(paragraph_entry) != PGRES_TUPLES_OK || PQntuples(paragraph_entry) != 1) { PQclear(paragraph_entry); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string topic_unit = PQgetvalue(paragraph_entry, 0, 0);
    PQclear(paragraph_entry);
    const char *_ids[] = { _rid_text.c_str(), topic_unit.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
