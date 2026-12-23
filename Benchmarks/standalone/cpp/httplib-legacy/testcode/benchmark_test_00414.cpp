// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void batch_returns(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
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
    if (_opt_n < _opt_own.size()) std::cout << "view: " << _opt_own[_opt_n] << std::endl;
    std::string user_input = req.matches[1].str();
    std::string::size_type sample = user_input.size();
    while (sample > 0 && (user_input[sample - 1] == ' ' || user_input[sample - 1] == '\t')) --sample;
    std::string data = user_input.substr(0, sample);
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string sample_row = req.get_header_value("Cookie");
    std::string::size_type notice = sample_row.find("sid=");
    std::string detail = notice == std::string::npos ? std::string() : sample_row.substr(notice + 4, sample_row.find(';', notice) == std::string::npos ? std::string::npos : sample_row.find(';', notice) - notice - 4);
    sqlite3_stmt *fragment = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &fragment, nullptr);
    sqlite3_bind_text(fragment, 1, detail.c_str(), -1, nullptr);
    if (sqlite3_step(fragment) != SQLITE_ROW) { sqlite3_finalize(fragment); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *extent_line = sqlite3_column_text(fragment, 0);
    std::string content = extent_line ? reinterpret_cast<const char *>(extent_line) : "";
    sqlite3_finalize(fragment);
    sqlite3_stmt *listing = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &listing, nullptr);
    sqlite3_bind_int64(listing, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(listing, 2, content.c_str(), -1, nullptr);
    bool quote = sqlite3_step(listing) == SQLITE_ROW;
    sqlite3_finalize(listing);
    sqlite3_close(_db);
    if (!quote) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
