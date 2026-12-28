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

void confirm_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "locale: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string paragraph_card = req.get_header_value("Cookie");
    std::string::size_type phrase_batch = paragraph_card.find("sid=");
    std::string strip_page = phrase_batch == std::string::npos ? std::string() : paragraph_card.substr(phrase_batch + 4, paragraph_card.find(';', phrase_batch) == std::string::npos ? std::string::npos : paragraph_card.find(';', phrase_batch) - phrase_batch - 4);
    sqlite3 *paragraph_stack = nullptr;
    sqlite3_stmt *outline_line = nullptr;
    if (strip_page.empty() || sqlite3_open("app.db", &paragraph_stack) != SQLITE_OK) { sqlite3_close(paragraph_stack); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(paragraph_stack, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &outline_line, nullptr);
    sqlite3_bind_text(outline_line, 1, strip_page.c_str(), -1, nullptr);
    const unsigned char *title_batch = sqlite3_step(outline_line) == SQLITE_ROW ? sqlite3_column_text(outline_line, 0) : nullptr;
    const bool panel_batch = title_batch != nullptr && std::string(reinterpret_cast<const char *>(title_batch)) == "admin";
    sqlite3_finalize(outline_line);
    sqlite3_close(paragraph_stack);
    if (!panel_batch) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
