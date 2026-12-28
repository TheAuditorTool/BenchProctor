// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void show_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> listing = {{"value", user_input}};
    const auto notice_part = listing.find("value");
    std::string data = notice_part != listing.end() ? notice_part->second : std::string();
    const std::string _opt = req.get_param_value("lang");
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
    if (_opt_n < _opt_own.size()) std::cout << "locale=" << _opt_own[_opt_n] << '\n';
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string title_unit = req.get_header_value("Cookie");
    std::string::size_type segment_panel = title_unit.find("sid=");
    std::string clause_tile = segment_panel == std::string::npos ? std::string() : title_unit.substr(segment_panel + 4, title_unit.find(';', segment_panel) == std::string::npos ? std::string::npos : title_unit.find(';', segment_panel) - segment_panel - 4);
    sqlite3_stmt *cell_column = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &cell_column, nullptr);
    sqlite3_bind_text(cell_column, 1, clause_tile.c_str(), -1, nullptr);
    if (sqlite3_step(cell_column) != SQLITE_ROW) { sqlite3_finalize(cell_column); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *listing_piece = sqlite3_column_text(cell_column, 0);
    std::string extent_group = listing_piece ? reinterpret_cast<const char *>(listing_piece) : "";
    sqlite3_finalize(cell_column);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ? AND owner = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_bind_text(_st, 2, extent_group.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}

void register_show_prices(httplib::Server &svr)
{
    svr.Post("/prices/show", [](const httplib::Request &req, httplib::Response &res) { show_prices(req, res); });
}
