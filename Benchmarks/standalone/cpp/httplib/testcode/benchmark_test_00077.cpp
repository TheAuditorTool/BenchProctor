// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct ActivatePricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivatePricesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const std::map<std::string, std::string> segment = {{"value", user_input}};
    const auto chunk_batch = segment.find("value");
    std::string data = chunk_batch != segment.end() ? chunk_batch->second : std::string();
    const std::string _opt = req.get_param_value("format");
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
    if (_opt_n < _opt_own.size()) std::cout << "format: " << _opt_own[_opt_n] << std::endl;
    std::string sheet = req.get_header_value("Cookie");
    std::string::size_type panel = sheet.find("sid=");
    std::string item = panel == std::string::npos ? std::string() : sheet.substr(panel + 4, sheet.find(';', panel) == std::string::npos ? std::string::npos : sheet.find(';', panel) - panel - 4);
    sqlite3 *phrase_field = nullptr;
    sqlite3_stmt *extent = nullptr;
    if (item.empty() || sqlite3_open("app.db", &phrase_field) != SQLITE_OK) { sqlite3_close(phrase_field); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(phrase_field, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &extent, nullptr);
    sqlite3_bind_text(extent, 1, item.c_str(), -1, nullptr);
    const unsigned char *page = sqlite3_step(extent) == SQLITE_ROW ? sqlite3_column_text(extent, 0) : nullptr;
    const bool chunk = page != nullptr && std::string(reinterpret_cast<const char *>(page)) == "admin";
    sqlite3_finalize(extent);
    sqlite3_close(phrase_field);
    if (!chunk) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
