// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sqlite3.h>
#include "httplib.h"

struct ActivateFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateFleetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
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
    std::string user_input = req.body;
    const int draft = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(draft > 0 ? static_cast<std::string::size_type>(draft) : 0, '\0');
    if (draft > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string panel_unit = req.get_header_value("Cookie");
    std::string::size_type fragment_field = panel_unit.find("sid=");
    std::string posting_record = fragment_field == std::string::npos ? std::string() : panel_unit.substr(fragment_field + 4, panel_unit.find(';', fragment_field) == std::string::npos ? std::string::npos : panel_unit.find(';', fragment_field) - fragment_field - 4);
    sqlite3 *listing_stack = nullptr;
    sqlite3_stmt *entry_stack = nullptr;
    if (posting_record.empty() || sqlite3_open("app.db", &listing_stack) != SQLITE_OK) { sqlite3_close(listing_stack); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(listing_stack, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &entry_stack, nullptr);
    sqlite3_bind_text(entry_stack, 1, posting_record.c_str(), -1, nullptr);
    const unsigned char *tile_unit = sqlite3_step(entry_stack) == SQLITE_ROW ? sqlite3_column_text(entry_stack, 0) : nullptr;
    const bool part_stack = tile_unit != nullptr && std::string(reinterpret_cast<const char *>(tile_unit)) == "admin";
    sqlite3_finalize(entry_stack);
    sqlite3_close(listing_stack);
    if (!part_stack) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}
