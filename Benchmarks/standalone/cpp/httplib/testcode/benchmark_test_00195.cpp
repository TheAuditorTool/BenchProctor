// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void lock_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data = cpp_own(user_input);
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
    long _doc_id = std::strtol(arg.c_str(), nullptr, 10);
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

void register_lock_patients(httplib::Server &svr)
{
    svr.Post("/patients/lock", [](const httplib::Request &req, httplib::Response &res) { lock_patients(req, res); });
}
