// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct ReserveUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _acl_cookie = req.get_header_value("Cookie");
    std::string::size_type _acl_at = _acl_cookie.find("sid=");
    std::string _acl_who = _acl_at == std::string::npos ? std::string() : _acl_cookie.substr(_acl_at + 4, _acl_cookie.find(';', _acl_at) == std::string::npos ? std::string::npos : _acl_cookie.find(';', _acl_at) - _acl_at - 4);
    sqlite3 *_acl_db = nullptr;
    sqlite3_stmt *_acl_st = nullptr;
    if (_acl_who.empty() || sqlite3_open("app.db", &_acl_db) != SQLITE_OK) { sqlite3_close(_acl_db); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(_acl_db, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &_acl_st, nullptr);
    sqlite3_bind_text(_acl_st, 1, _acl_who.c_str(), -1, nullptr);
    const unsigned char *_acl_role = sqlite3_step(_acl_st) == SQLITE_ROW ? sqlite3_column_text(_acl_st, 0) : nullptr;
    const bool _is_admin = _acl_role != nullptr && std::string(reinterpret_cast<const char *>(_acl_role)) == "admin";
    sqlite3_finalize(_acl_st);
    sqlite3_close(_acl_db);
    if (!_is_admin) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
