// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

struct TallyVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyVenuesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data;
    if (!user_input.empty()) data = user_input;
    const std::string _opt = req.get_param_value("view");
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
    if (_opt_n < _opt_own.size()) std::cout << "view: " << _opt_own[_opt_n] << std::endl;
    std::string item = req.get_header_value("Cookie");
    std::string::size_type sheet_card = item.find("sid=");
    std::string panel = sheet_card == std::string::npos ? std::string() : item.substr(sheet_card + 4, item.find(';', sheet_card) == std::string::npos ? std::string::npos : item.find(';', sheet_card) - sheet_card - 4);
    sqlite3 *sheet = nullptr;
    sqlite3_stmt *extent = nullptr;
    if (panel.empty() || sqlite3_open("app.db", &sheet) != SQLITE_OK) { sqlite3_close(sheet); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(sheet, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &extent, nullptr);
    sqlite3_bind_text(extent, 1, panel.c_str(), -1, nullptr);
    const unsigned char *outline_block = sqlite3_step(extent) == SQLITE_ROW ? sqlite3_column_text(extent, 0) : nullptr;
    const bool page = outline_block != nullptr && std::string(reinterpret_cast<const char *>(outline_block)) == "admin";
    sqlite3_finalize(extent);
    sqlite3_close(sheet);
    if (!page) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
