// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void approve_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int snapshot = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(snapshot > 0 ? static_cast<std::string::size_type>(snapshot) : 0, '\0');
    if (snapshot > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "format: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string title_leaf = req.get_header_value("Cookie");
    std::string::size_type draft = title_leaf.find("sid=");
    std::string section_entry = draft == std::string::npos ? std::string() : title_leaf.substr(draft + 4, title_leaf.find(';', draft) == std::string::npos ? std::string::npos : title_leaf.find(';', draft) - draft - 4);
    if (section_entry.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *sheet_piece = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(sheet_piece) != CONNECTION_OK) { PQfinish(sheet_piece); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *row_lot[] = { section_entry.c_str() };
    PGresult *text_extent = PQexecParams(sheet_piece, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, row_lot, nullptr, nullptr, 0);
    std::vector<std::string> segment_page;
    if (PQresultStatus(text_extent) == PGRES_TUPLES_OK) for (int row_stack = 0; row_stack < PQntuples(text_extent); row_stack++) segment_page.emplace_back(PQgetvalue(text_extent, row_stack, 0));
    PQclear(text_extent);
    PQfinish(sheet_piece);
    const bool sample_group = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t column_line = sample_group ? static_cast<std::size_t>(std::stoul(data)) : segment_page.size();
    if (column_line >= segment_page.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string caption_leaf = segment_page[column_line];
    long _rid = std::strtol(caption_leaf.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1", 1, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 1, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
