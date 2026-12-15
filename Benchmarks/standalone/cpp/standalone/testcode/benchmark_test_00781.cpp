// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <vector>
#include <sqlite3.h>

void extend_installments(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_acl_user = std::getenv("REMOTE_USER");
    std::string _acl_who = _acl_user ? _acl_user : "";
    sqlite3 *_acl_db = nullptr;
    sqlite3_stmt *_acl_st = nullptr;
    if (_acl_who.empty() || sqlite3_open("app.db", &_acl_db) != SQLITE_OK) { sqlite3_close(_acl_db); return; }
    sqlite3_prepare_v2(_acl_db, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &_acl_st, nullptr);
    sqlite3_bind_text(_acl_st, 1, _acl_who.c_str(), -1, nullptr);
    std::vector<std::string> _owned_records;
    while (sqlite3_step(_acl_st) == SQLITE_ROW) { const unsigned char *_acl_id = sqlite3_column_text(_acl_st, 0); if (_acl_id) _owned_records.emplace_back(reinterpret_cast<const char *>(_acl_id)); }
    sqlite3_finalize(_acl_st);
    sqlite3_close(_acl_db);
    const bool _acl_digits = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t _position = _acl_digits ? static_cast<std::size_t>(std::stoul(data)) : _owned_records.size();
    if (_position >= _owned_records.size()) return;
    std::string arg = _owned_records[_position];
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); std::cerr << "document store unavailable" << std::endl; return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, arg.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); std::cerr << "no such document" << std::endl; return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    std::cout << _doc << std::endl;
}
