// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void reopen_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string chunk = req.get_header_value("Cookie");
    std::string::size_type part_line = chunk.find("sid=");
    std::string page = part_line == std::string::npos ? std::string() : chunk.substr(part_line + 4, chunk.find(';', part_line) == std::string::npos ? std::string::npos : chunk.find(';', part_line) - part_line - 4);
    sqlite3 *sheet = nullptr;
    sqlite3_stmt *panel = nullptr;
    if (page.empty() || sqlite3_open("app.db", &sheet) != SQLITE_OK) { sqlite3_close(sheet); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(sheet, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &panel, nullptr);
    sqlite3_bind_text(panel, 1, page.c_str(), -1, nullptr);
    const unsigned char *page_piece = sqlite3_step(panel) == SQLITE_ROW ? sqlite3_column_text(panel, 0) : nullptr;
    const bool extent = page_piece != nullptr && std::string(reinterpret_cast<const char *>(page_piece)) == "admin";
    sqlite3_finalize(panel);
    sqlite3_close(sheet);
    if (!extent) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    long _rid = std::strtol(user_input.c_str(), nullptr, 10);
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

void register_reopen_fleets(httplib::Server &svr)
{
    svr.Post("/fleets/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_fleets(req, res); });
}
