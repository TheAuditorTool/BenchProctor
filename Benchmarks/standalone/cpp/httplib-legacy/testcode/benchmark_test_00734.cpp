// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct NotebookPiece { std::string listing; };

void activate_parcels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "showing sort order " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.get_param_value("id");
    NotebookPiece tile_extent{user_input};
    std::string data = tile_extent.listing;
    std::string fragment = req.get_header_value("Cookie");
    std::string::size_type content = fragment.find("sid=");
    std::string quote = content == std::string::npos ? std::string() : fragment.substr(content + 4, fragment.find(';', content) == std::string::npos ? std::string::npos : fragment.find(';', content) - content - 4);
    if (quote.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *posting_record = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(posting_record) != CONNECTION_OK) { PQfinish(posting_record); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *notice[] = { quote.c_str() };
    PGresult *detail = PQexecParams(posting_record, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, notice, nullptr, nullptr, 0);
    std::vector<std::string> sample;
    if (PQresultStatus(detail) == PGRES_TUPLES_OK) for (int portion_tile = 0; portion_tile < PQntuples(detail); portion_tile++) sample.emplace_back(PQgetvalue(detail, portion_tile, 0));
    PQclear(detail);
    PQfinish(posting_record);
    const bool piece_sheet = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t remark_item = piece_sheet ? static_cast<std::size_t>(std::stoul(data)) : sample.size();
    if (remark_item >= sample.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string element_panel = sample[remark_item];
    long _rid = std::strtol(element_panel.c_str(), nullptr, 10);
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

void register_activate_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/activate", [](const httplib::Request &req, httplib::Response &res) { activate_parcels(req, res); });
}
