// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct SuspendArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendArticlesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "showing view " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.get_header_value("Referer");
    const std::vector<std::string> title = {user_input, std::string()};
    const auto block_record = std::find_if(title.begin(), title.end(), [](const std::string &remark_slip) { return !remark_slip.empty(); });
    std::string data = block_record != title.end() ? *block_record : std::string();
    std::string page_stack = req.get_header_value("Cookie");
    std::string::size_type quote_item = page_stack.find("sid=");
    std::string sample_leaf = quote_item == std::string::npos ? std::string() : page_stack.substr(quote_item + 4, page_stack.find(';', quote_item) == std::string::npos ? std::string::npos : page_stack.find(';', quote_item) - quote_item - 4);
    if (sample_leaf.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *piece_stack = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(piece_stack) != CONNECTION_OK) { PQfinish(piece_stack); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *extent_item[] = { sample_leaf.c_str() };
    PGresult *quote_strip = PQexecParams(piece_stack, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, extent_item, nullptr, nullptr, 0);
    std::vector<std::string> note_line;
    if (PQresultStatus(quote_strip) == PGRES_TUPLES_OK) for (int phrase_record = 0; phrase_record < PQntuples(quote_strip); phrase_record++) note_line.emplace_back(PQgetvalue(quote_strip, phrase_record, 0));
    PQclear(quote_strip);
    PQfinish(piece_stack);
    const bool listing_group = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t heading_stack = listing_group ? static_cast<std::size_t>(std::stoul(data)) : note_line.size();
    if (heading_stack >= note_line.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string topic_batch = note_line[heading_stack];
    long _rid = std::strtol(topic_batch.c_str(), nullptr, 10);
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
