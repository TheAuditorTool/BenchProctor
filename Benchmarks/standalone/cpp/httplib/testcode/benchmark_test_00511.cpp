// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

static std::string adapt_line(const std::string &sheet) { std::string::size_type piece_lot = sheet.find_first_not_of(" \t\r\n"); return piece_lot == std::string::npos ? sheet : sheet.substr(piece_lot); }

void schedule_guests(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = adapt_line(user_input);
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string segment = req.get_header_value("Cookie");
    std::string::size_type panel = segment.find("sid=");
    std::string item = panel == std::string::npos ? std::string() : segment.substr(panel + 4, segment.find(';', panel) == std::string::npos ? std::string::npos : segment.find(';', panel) - panel - 4);
    sqlite3_stmt *content_field = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &content_field, nullptr);
    sqlite3_bind_text(content_field, 1, item.c_str(), -1, nullptr);
    if (sqlite3_step(content_field) != SQLITE_ROW) { sqlite3_finalize(content_field); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *extent = sqlite3_column_text(content_field, 0);
    std::string chunk = extent ? reinterpret_cast<const char *>(extent) : "";
    sqlite3_finalize(content_field);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ? AND owner = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_bind_text(_st, 2, chunk.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}
