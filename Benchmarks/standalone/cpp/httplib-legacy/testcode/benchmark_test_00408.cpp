// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

struct CreateTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CreateTicketsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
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
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _doc_path = "/var/app/documents/" + std::to_string(_doc_id) + ".pdf";
    int _dfd = open(_doc_path.c_str(), O_RDONLY | O_CLOEXEC);
    if (_dfd < 0) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
    std::string _pdf;
    char _chunk[4096];
    ssize_t _got;
    while ((_got = read(_dfd, _chunk, sizeof(_chunk))) > 0) _pdf.append(_chunk, static_cast<size_t>(_got));
    close(_dfd);
    res.set_content(_pdf, "application/pdf");
}
