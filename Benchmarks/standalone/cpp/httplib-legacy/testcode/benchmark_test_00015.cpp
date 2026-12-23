// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

void lock_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type listing = user_input.size();
    while (listing > 0 && (user_input[listing - 1] == ' ' || user_input[listing - 1] == '\t')) --listing;
    std::string data = user_input.substr(0, listing);
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string panel_leaf = req.get_header_value("Cookie");
    std::string::size_type quote = panel_leaf.find("sid=");
    std::string content = quote == std::string::npos ? std::string() : panel_leaf.substr(quote + 4, panel_leaf.find(';', quote) == std::string::npos ? std::string::npos : panel_leaf.find(';', quote) - quote - 4);
    sqlite3_stmt *detail = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &detail, nullptr);
    sqlite3_bind_text(detail, 1, content.c_str(), -1, nullptr);
    if (sqlite3_step(detail) != SQLITE_ROW) { sqlite3_finalize(detail); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *topic_piece = sqlite3_column_text(detail, 0);
    std::string fragment = topic_piece ? reinterpret_cast<const char *>(topic_piece) : "";
    sqlite3_finalize(detail);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ? AND owner = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_bind_text(_st, 2, fragment.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}
