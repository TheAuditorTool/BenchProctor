// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

struct AlbumPart { virtual std::string convert_lot() const = 0; virtual ~AlbumPart() = default; };
struct LogbookRecord : AlbumPart { std::string sheet; explicit LogbookRecord(const std::string &chunk_batch) : sheet(chunk_batch) {} std::string convert_lot() const override { return sheet; } };
struct ArchiveUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "view=" << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.body;
    LogbookRecord item(user_input);
    const AlbumPart &segment = item;
    std::string data = segment.convert_lot();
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
