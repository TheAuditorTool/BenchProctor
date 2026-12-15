// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct SettleInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleInstallmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string _cookie = req.get_header_value("Cookie");
    std::string::size_type _sid_at = _cookie.find("sid=");
    std::string _sid = _sid_at == std::string::npos ? std::string() : _cookie.substr(_sid_at + 4, _cookie.find(';', _sid_at) == std::string::npos ? std::string::npos : _cookie.find(';', _sid_at) - _sid_at - 4);
    sqlite3_stmt *_ses = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &_ses, nullptr);
    sqlite3_bind_text(_ses, 1, _sid.c_str(), -1, nullptr);
    if (sqlite3_step(_ses) != SQLITE_ROW) { sqlite3_finalize(_ses); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *_owner_col = sqlite3_column_text(_ses, 0);
    std::string _principal = _owner_col ? reinterpret_cast<const char *>(_owner_col) : "";
    sqlite3_finalize(_ses);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ? AND owner = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_bind_text(_st, 2, _principal.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}
