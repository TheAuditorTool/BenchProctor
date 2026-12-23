// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void update_vendors(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_n = std::strtoul(_opt.c_str(), nullptr, 10);
    std::vector<std::string> _opt_own;
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(b.title, '') FROM bookmarks b JOIN sessions s ON s.owner = b.owner WHERE s.sid = ?1 ORDER BY b.id", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        while (sqlite3_step(_opt_st) == SQLITE_ROW) _opt_own.emplace_back(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)));
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    if (_opt_n < _opt_own.size()) std::cout << "locale=" << _opt_own[_opt_n] << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string panel = req.get_header_value("Cookie");
    std::string::size_type remark_part = panel.find("sid=");
    std::string segment = remark_part == std::string::npos ? std::string() : panel.substr(remark_part + 4, panel.find(';', remark_part) == std::string::npos ? std::string::npos : panel.find(';', remark_part) - remark_part - 4);
    sqlite3_stmt *sheet = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &sheet, nullptr);
    sqlite3_bind_text(sheet, 1, segment.c_str(), -1, nullptr);
    if (sqlite3_step(sheet) != SQLITE_ROW) { sqlite3_finalize(sheet); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *extent = sqlite3_column_text(sheet, 0);
    std::string title_strip = extent ? reinterpret_cast<const char *>(extent) : "";
    sqlite3_finalize(sheet);
    sqlite3_stmt *chunk = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &chunk, nullptr);
    sqlite3_bind_int64(chunk, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(chunk, 2, title_strip.c_str(), -1, nullptr);
    bool item = sqlite3_step(chunk) == SQLITE_ROW;
    sqlite3_finalize(chunk);
    sqlite3_close(_db);
    if (!item) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
