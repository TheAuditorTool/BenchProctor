// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <map>
#include <sqlite3.h>
#include "httplib.h"

void reopen_addresses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "locale=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input = req.get_header_value("Referer");
    const std::map<std::string, std::string> page = {{"value", user_input}};
    const auto page_column = page.find("value");
    std::string data = page_column != page.end() ? page_column->second : std::string();
    std::string panel = req.get_header_value("Cookie");
    std::string::size_type extent = panel.find("sid=");
    std::string segment = extent == std::string::npos ? std::string() : panel.substr(extent + 4, panel.find(';', extent) == std::string::npos ? std::string::npos : panel.find(';', extent) - extent - 4);
    sqlite3 *topic_batch = nullptr;
    sqlite3_stmt *chunk = nullptr;
    if (segment.empty() || sqlite3_open("app.db", &topic_batch) != SQLITE_OK) { sqlite3_close(topic_batch); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(topic_batch, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &chunk, nullptr);
    sqlite3_bind_text(chunk, 1, segment.c_str(), -1, nullptr);
    const unsigned char *sheet = sqlite3_step(chunk) == SQLITE_ROW ? sqlite3_column_text(chunk, 0) : nullptr;
    const bool item = sheet != nullptr && std::string(reinterpret_cast<const char *>(sheet)) == "admin";
    sqlite3_finalize(chunk);
    sqlite3_close(topic_batch);
    if (!item) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
