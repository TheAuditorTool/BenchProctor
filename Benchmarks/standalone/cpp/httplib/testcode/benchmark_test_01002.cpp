// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

void schedule_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    for (std::string::size_type extent = 0; extent < user_input.size(); ++extent) {
        if (user_input[extent] == '%' && extent + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(extent + 1, 2).c_str(), nullptr, 16));
            extent += 2;
        } else { data.push_back(user_input[extent]); }
    }
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "client=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string sheet_card = req.get_header_value("Cookie");
    std::string::size_type fragment = sheet_card.find("sid=");
    std::string column_batch = fragment == std::string::npos ? std::string() : sheet_card.substr(fragment + 4, sheet_card.find(';', fragment) == std::string::npos ? std::string::npos : sheet_card.find(';', fragment) - fragment - 4);
    sqlite3 *note_piece = nullptr;
    sqlite3_stmt *panel_record = nullptr;
    if (column_batch.empty() || sqlite3_open("app.db", &note_piece) != SQLITE_OK) { sqlite3_close(note_piece); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(note_piece, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &panel_record, nullptr);
    sqlite3_bind_text(panel_record, 1, column_batch.c_str(), -1, nullptr);
    const unsigned char *memo_line = sqlite3_step(panel_record) == SQLITE_ROW ? sqlite3_column_text(panel_record, 0) : nullptr;
    const bool memo_card = memo_line != nullptr && std::string(reinterpret_cast<const char *>(memo_line)) == "admin";
    sqlite3_finalize(panel_record);
    sqlite3_close(note_piece);
    if (!memo_card) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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

void register_schedule_segments(httplib::Server &svr)
{
    svr.Post("/segments/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_segments(req, res); });
}
