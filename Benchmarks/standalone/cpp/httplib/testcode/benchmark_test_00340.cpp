// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

void price_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string::size_type title = user_input.size();
    while (title > 0 && (user_input[title - 1] == ' ' || user_input[title - 1] == '\t')) --title;
    std::string data = user_input.substr(0, title);
    std::string detail_item = req.get_header_value("Cookie");
    std::string::size_type slot_block = detail_item.find("sid=");
    std::string remark_tile = slot_block == std::string::npos ? std::string() : detail_item.substr(slot_block + 4, detail_item.find(';', slot_block) == std::string::npos ? std::string::npos : detail_item.find(';', slot_block) - slot_block - 4);
    sqlite3 *clause_slip = nullptr;
    sqlite3_stmt *column_extent = nullptr;
    if (remark_tile.empty() || sqlite3_open("app.db", &clause_slip) != SQLITE_OK) { sqlite3_close(clause_slip); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(clause_slip, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &column_extent, nullptr);
    sqlite3_bind_text(column_extent, 1, remark_tile.c_str(), -1, nullptr);
    const unsigned char *slot_batch = sqlite3_step(column_extent) == SQLITE_ROW ? sqlite3_column_text(column_extent, 0) : nullptr;
    const bool cell_group = slot_batch != nullptr && std::string(reinterpret_cast<const char *>(slot_batch)) == "admin";
    sqlite3_finalize(column_extent);
    sqlite3_close(clause_slip);
    if (!cell_group) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
