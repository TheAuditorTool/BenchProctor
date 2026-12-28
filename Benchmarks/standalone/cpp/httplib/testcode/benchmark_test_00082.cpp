// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void track_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "sort order: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string fragment = req.get_header_value("Cookie");
    std::string::size_type sheet_line = fragment.find("sid=");
    std::string title = sheet_line == std::string::npos ? std::string() : fragment.substr(sheet_line + 4, fragment.find(';', sheet_line) == std::string::npos ? std::string::npos : fragment.find(';', sheet_line) - sheet_line - 4);
    sqlite3 *row_panel = nullptr;
    sqlite3_stmt *summary_slip = nullptr;
    if (title.empty() || sqlite3_open("app.db", &row_panel) != SQLITE_OK) { sqlite3_close(row_panel); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(row_panel, "SELECT d.id FROM documents d JOIN sessions s ON s.owner = d.owner WHERE s.sid = ? ORDER BY d.id", -1, &summary_slip, nullptr);
    sqlite3_bind_text(summary_slip, 1, title.c_str(), -1, nullptr);
    std::vector<std::string> panel_part;
    while (sqlite3_step(summary_slip) == SQLITE_ROW) { const unsigned char *caption_part = sqlite3_column_text(summary_slip, 0); if (caption_part) panel_part.emplace_back(reinterpret_cast<const char *>(caption_part)); }
    sqlite3_finalize(summary_slip);
    sqlite3_close(row_panel);
    const bool tile_record = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t card_row = tile_record ? static_cast<std::size_t>(std::stoul(data)) : panel_part.size();
    if (card_row >= panel_part.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string row_page = panel_part[card_row];
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, row_page.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}

void register_track_orders(httplib::Server &svr)
{
    svr.Post("/orders/track", [](const httplib::Request &req, httplib::Response &res) { track_orders(req, res); });
}
