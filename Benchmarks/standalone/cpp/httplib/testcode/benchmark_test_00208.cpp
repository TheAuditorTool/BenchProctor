// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void lock_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _acl_cookie = req.get_header_value("Cookie");
    std::string::size_type _acl_at = _acl_cookie.find("sid=");
    std::string _acl_who = _acl_at == std::string::npos ? std::string() : _acl_cookie.substr(_acl_at + 4, _acl_cookie.find(';', _acl_at) == std::string::npos ? std::string::npos : _acl_cookie.find(';', _acl_at) - _acl_at - 4);
    sqlite3 *_acl_db = nullptr;
    sqlite3_stmt *_acl_st = nullptr;
    if (_acl_who.empty() || sqlite3_open("app.db", &_acl_db) != SQLITE_OK) { sqlite3_close(_acl_db); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(_acl_db, "SELECT d.id FROM documents d JOIN sessions s ON s.owner = d.owner WHERE s.sid = ? ORDER BY d.id", -1, &_acl_st, nullptr);
    sqlite3_bind_text(_acl_st, 1, _acl_who.c_str(), -1, nullptr);
    std::vector<std::string> _owned_records;
    while (sqlite3_step(_acl_st) == SQLITE_ROW) { const unsigned char *_acl_id = sqlite3_column_text(_acl_st, 0); if (_acl_id) _owned_records.emplace_back(reinterpret_cast<const char *>(_acl_id)); }
    sqlite3_finalize(_acl_st);
    sqlite3_close(_acl_db);
    const bool _acl_digits = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t _position = _acl_digits ? static_cast<std::size_t>(std::stoul(data)) : _owned_records.size();
    if (_position >= _owned_records.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string arg = _owned_records[_position];
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, arg.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}
