// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

void reschedule_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string listing = req.get_header_value("Cookie");
    std::string::size_type part_lot = listing.find("sid=");
    std::string fragment = part_lot == std::string::npos ? std::string() : listing.substr(part_lot + 4, listing.find(';', part_lot) == std::string::npos ? std::string::npos : listing.find(';', part_lot) - part_lot - 4);
    sqlite3_stmt *detail = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &detail, nullptr);
    sqlite3_bind_text(detail, 1, fragment.c_str(), -1, nullptr);
    if (sqlite3_step(detail) != SQLITE_ROW) { sqlite3_finalize(detail); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *content = sqlite3_column_text(detail, 0);
    std::string entry_stack = content ? reinterpret_cast<const char *>(content) : "";
    sqlite3_finalize(detail);
    sqlite3_stmt *sample = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &sample, nullptr);
    sqlite3_bind_int64(sample, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(sample, 2, entry_stack.c_str(), -1, nullptr);
    bool notice = sqlite3_step(sample) == SQLITE_ROW;
    sqlite3_finalize(sample);
    sqlite3_close(_db);
    if (!notice) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
