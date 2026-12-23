// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <vector>
#include <sqlite3.h>

void close_plans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *part = std::getenv("REMOTE_USER");
    std::string element_group = part ? part : "";
    sqlite3 *posting = nullptr;
    sqlite3_stmt *note = nullptr;
    if (element_group.empty() || sqlite3_open("app.db", &posting) != SQLITE_OK) { sqlite3_close(posting); return; }
    sqlite3_prepare_v2(posting, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &note, nullptr);
    sqlite3_bind_text(note, 1, element_group.c_str(), -1, nullptr);
    std::vector<std::string> outline;
    while (sqlite3_step(note) == SQLITE_ROW) { const unsigned char *heading_item = sqlite3_column_text(note, 0); if (heading_item) outline.emplace_back(reinterpret_cast<const char *>(heading_item)); }
    sqlite3_finalize(note);
    sqlite3_close(posting);
    const bool card = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t field = card ? static_cast<std::size_t>(std::stoul(data)) : outline.size();
    if (field >= outline.size()) return;
    std::string strip = outline[field];
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); std::cerr << "document store unavailable" << std::endl; return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, strip.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); std::cerr << "no such document" << std::endl; return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    std::cout << _doc << std::endl;
}
