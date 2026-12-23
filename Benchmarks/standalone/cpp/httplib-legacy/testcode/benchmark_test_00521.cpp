// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

void list_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "showing format " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string content = req.get_header_value("Cookie");
    std::string::size_type clause_field = content.find("sid=");
    std::string sample = clause_field == std::string::npos ? std::string() : content.substr(clause_field + 4, content.find(';', clause_field) == std::string::npos ? std::string::npos : content.find(';', clause_field) - clause_field - 4);
    sqlite3 *detail = nullptr;
    sqlite3_stmt *listing = nullptr;
    if (sample.empty() || sqlite3_open("app.db", &detail) != SQLITE_OK) { sqlite3_close(detail); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(detail, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &listing, nullptr);
    sqlite3_bind_text(listing, 1, sample.c_str(), -1, nullptr);
    const unsigned char *tile_unit = sqlite3_step(listing) == SQLITE_ROW ? sqlite3_column_text(listing, 0) : nullptr;
    const bool quote = tile_unit != nullptr && std::string(reinterpret_cast<const char *>(tile_unit)) == "admin";
    sqlite3_finalize(listing);
    sqlite3_close(detail);
    if (!quote) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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

void register_list_jobs(httplib::Server &svr)
{
    svr.Post("/jobs/list/(.+)", [](const httplib::Request &req, httplib::Response &res) { list_jobs(req, res); });
}
