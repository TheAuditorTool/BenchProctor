// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void duplicate_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> extent = {{"value", user_input}};
    const std::map<std::string, std::string> segment_item = {{"value", ""}, {"mode", "plain"}};
    extent.insert(segment_item.begin(), segment_item.end());
    std::string data = extent["value"];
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
    std::string sheet = req.get_header_value("Cookie");
    std::string::size_type panel = sheet.find("sid=");
    std::string chunk = panel == std::string::npos ? std::string() : sheet.substr(panel + 4, sheet.find(';', panel) == std::string::npos ? std::string::npos : sheet.find(';', panel) - panel - 4);
    sqlite3 *snapshot_group = nullptr;
    sqlite3_stmt *segment = nullptr;
    if (chunk.empty() || sqlite3_open("app.db", &snapshot_group) != SQLITE_OK) { sqlite3_close(snapshot_group); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(snapshot_group, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &segment, nullptr);
    sqlite3_bind_text(segment, 1, chunk.c_str(), -1, nullptr);
    const unsigned char *item = sqlite3_step(segment) == SQLITE_ROW ? sqlite3_column_text(segment, 0) : nullptr;
    const bool page = item != nullptr && std::string(reinterpret_cast<const char *>(item)) == "admin";
    sqlite3_finalize(segment);
    sqlite3_close(snapshot_group);
    if (!page) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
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

void register_duplicate_grants(httplib::Server &svr)
{
    svr.Post("/grants/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_grants(req, res); });
}
