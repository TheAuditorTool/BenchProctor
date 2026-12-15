// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

struct ResumeClinicsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeClinicsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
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
    sqlite3_stmt *_own = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &_own, nullptr);
    sqlite3_bind_int64(_own, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(_own, 2, _principal.c_str(), -1, nullptr);
    bool _owns = sqlite3_step(_own) == SQLITE_ROW;
    sqlite3_finalize(_own);
    sqlite3_close(_db);
    if (!_owns) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
