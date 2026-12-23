// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sqlite3.h>
#include "httplib.h"

void duplicate_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int page = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(page > 0 ? static_cast<std::string::size_type>(page) : 0, '\0');
    if (page > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "view: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string phrase_strip = req.get_header_value("Cookie");
    std::string::size_type segment = phrase_strip.find("sid=");
    std::string extent = segment == std::string::npos ? std::string() : phrase_strip.substr(segment + 4, phrase_strip.find(';', segment) == std::string::npos ? std::string::npos : phrase_strip.find(';', segment) - segment - 4);
    sqlite3 *item = nullptr;
    sqlite3_stmt *note_group = nullptr;
    if (extent.empty() || sqlite3_open("app.db", &item) != SQLITE_OK) { sqlite3_close(item); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(item, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &note_group, nullptr);
    sqlite3_bind_text(note_group, 1, extent.c_str(), -1, nullptr);
    const unsigned char *sheet = sqlite3_step(note_group) == SQLITE_ROW ? sqlite3_column_text(note_group, 0) : nullptr;
    const bool panel = sheet != nullptr && std::string(reinterpret_cast<const char *>(sheet)) == "admin";
    sqlite3_finalize(note_group);
    sqlite3_close(item);
    if (!panel) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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

void register_duplicate_visits(httplib::Server &svr)
{
    svr.Post("/visits/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_visits(req, res); });
}
