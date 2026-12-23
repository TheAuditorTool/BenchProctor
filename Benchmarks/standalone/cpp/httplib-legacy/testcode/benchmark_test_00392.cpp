// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void schedule_estimates(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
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
    if (_opt_n < _opt_own.size()) std::cout << "locale: " << _opt_own[_opt_n] << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input.substr(0, 1048576);
    std::string content = req.get_header_value("Cookie");
    std::string::size_type slot_line = content.find("sid=");
    std::string quote = slot_line == std::string::npos ? std::string() : content.substr(slot_line + 4, content.find(';', slot_line) == std::string::npos ? std::string::npos : content.find(';', slot_line) - slot_line - 4);
    sqlite3 *sample = nullptr;
    sqlite3_stmt *fragment = nullptr;
    if (quote.empty() || sqlite3_open("app.db", &sample) != SQLITE_OK) { sqlite3_close(sample); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(sample, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &fragment, nullptr);
    sqlite3_bind_text(fragment, 1, quote.c_str(), -1, nullptr);
    const unsigned char *draft_panel = sqlite3_step(fragment) == SQLITE_ROW ? sqlite3_column_text(fragment, 0) : nullptr;
    const bool detail = draft_panel != nullptr && std::string(reinterpret_cast<const char *>(draft_panel)) == "admin";
    sqlite3_finalize(fragment);
    sqlite3_close(sample);
    if (!detail) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
