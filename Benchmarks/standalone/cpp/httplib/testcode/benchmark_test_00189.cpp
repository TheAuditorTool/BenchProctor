// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct SplitSeasonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitSeasonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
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
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char sheet : user_input) { if (sheet == '\0') break; data.push_back(sheet); }
    std::string caption_extent = req.get_header_value("Cookie");
    std::string::size_type panel = caption_extent.find("sid=");
    std::string page = panel == std::string::npos ? std::string() : caption_extent.substr(panel + 4, caption_extent.find(';', panel) == std::string::npos ? std::string::npos : caption_extent.find(';', panel) - panel - 4);
    if (page.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *chunk = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(chunk) != CONNECTION_OK) { PQfinish(chunk); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *block_record[] = { page.c_str() };
    PGresult *extent = PQexecParams(chunk, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, block_record, nullptr, nullptr, 0);
    std::vector<std::string> item;
    if (PQresultStatus(extent) == PGRES_TUPLES_OK) for (int segment = 0; segment < PQntuples(extent); segment++) item.emplace_back(PQgetvalue(extent, segment, 0));
    PQclear(extent);
    PQfinish(chunk);
    const bool segment_extent = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t listing_entry = segment_extent ? static_cast<std::size_t>(std::stoul(data)) : item.size();
    if (listing_entry >= item.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string excerpt_slip = item[listing_entry];
    long _rid = std::strtol(excerpt_slip.c_str(), nullptr, 10);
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
