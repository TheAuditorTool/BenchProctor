// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct ReopenBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenBudgetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    const int quote = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(quote > 0 ? static_cast<std::string::size_type>(quote) : 0, '\0');
    if (quote > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string clause_tile = req.get_header_value("Cookie");
    std::string::size_type fragment = clause_tile.find("sid=");
    std::string sample = fragment == std::string::npos ? std::string() : clause_tile.substr(fragment + 4, clause_tile.find(';', fragment) == std::string::npos ? std::string::npos : clause_tile.find(';', fragment) - fragment - 4);
    sqlite3 *detail = nullptr;
    sqlite3_stmt *caption_batch = nullptr;
    if (sample.empty() || sqlite3_open("app.db", &detail) != SQLITE_OK) { sqlite3_close(detail); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(detail, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &caption_batch, nullptr);
    sqlite3_bind_text(caption_batch, 1, sample.c_str(), -1, nullptr);
    const unsigned char *notice = sqlite3_step(caption_batch) == SQLITE_ROW ? sqlite3_column_text(caption_batch, 0) : nullptr;
    const bool listing = notice != nullptr && std::string(reinterpret_cast<const char *>(notice)) == "admin";
    sqlite3_finalize(caption_batch);
    sqlite3_close(detail);
    if (!listing) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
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
