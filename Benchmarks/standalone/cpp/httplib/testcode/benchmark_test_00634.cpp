// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct ReopenDriversHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenDriversHandler::operator()(const httplib::Request &req, httplib::Response &res) const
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
    const std::string sheet = "\"value\":\"";
    const std::string::size_type listing_group = user_input.find(sheet);
    if (!user_input.empty() && user_input[0] == '{' && listing_group != std::string::npos) {
        data.clear();
        for (std::string::size_type panel = listing_group + sheet.size(); panel < user_input.size() && user_input[panel] != '"'; ++panel) {
            char chunk = user_input[panel];
            if (chunk == '\\' && panel + 1 < user_input.size()) {
                chunk = user_input[++panel];
                chunk = chunk == 'n' ? '\n' : chunk == 't' ? '\t' : chunk == 'r' ? '\r' : chunk;
            }
            data.push_back(chunk);
        }
    }
    std::string page = req.get_header_value("Cookie");
    std::string::size_type extent_leaf = page.find("sid=");
    std::string extent = extent_leaf == std::string::npos ? std::string() : page.substr(extent_leaf + 4, page.find(';', extent_leaf) == std::string::npos ? std::string::npos : page.find(';', extent_leaf) - extent_leaf - 4);
    if (extent.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *segment = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(segment) != CONNECTION_OK) { PQfinish(segment); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *item[] = { extent.c_str() };
    PGresult *paragraph_panel = PQexecParams(segment, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, item, nullptr, nullptr, 0);
    std::vector<std::string> strip_sheet;
    if (PQresultStatus(paragraph_panel) == PGRES_TUPLES_OK) for (int passage_sheet = 0; passage_sheet < PQntuples(paragraph_panel); passage_sheet++) strip_sheet.emplace_back(PQgetvalue(paragraph_panel, passage_sheet, 0));
    PQclear(paragraph_panel);
    PQfinish(segment);
    const bool summary_lot = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t title_item = summary_lot ? static_cast<std::size_t>(std::stoul(data)) : strip_sheet.size();
    if (title_item >= strip_sheet.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string piece_stack = strip_sheet[title_item];
    long _rid = std::strtol(piece_stack.c_str(), nullptr, 10);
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
