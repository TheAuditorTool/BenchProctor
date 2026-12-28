// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

struct SplitProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitProductsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "showing locale " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string draft = req.get_header_value("Cookie");
    std::string::size_type segment_page = draft.find("sid=");
    std::string memo_tile = segment_page == std::string::npos ? std::string() : draft.substr(segment_page + 4, draft.find(';', segment_page) == std::string::npos ? std::string::npos : draft.find(';', segment_page) - segment_page - 4);
    sqlite3 *note_slip = nullptr;
    sqlite3_stmt *panel_block = nullptr;
    if (memo_tile.empty() || sqlite3_open("app.db", &note_slip) != SQLITE_OK) { sqlite3_close(note_slip); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(note_slip, "SELECT d.id FROM documents d JOIN sessions s ON s.owner = d.owner WHERE s.sid = ? ORDER BY d.id", -1, &panel_block, nullptr);
    sqlite3_bind_text(panel_block, 1, memo_tile.c_str(), -1, nullptr);
    std::vector<std::string> excerpt_sheet;
    while (sqlite3_step(panel_block) == SQLITE_ROW) { const unsigned char *excerpt_field = sqlite3_column_text(panel_block, 0); if (excerpt_field) excerpt_sheet.emplace_back(reinterpret_cast<const char *>(excerpt_field)); }
    sqlite3_finalize(panel_block);
    sqlite3_close(note_slip);
    const bool segment_batch = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t section_row = segment_batch ? static_cast<std::size_t>(std::stoul(data)) : excerpt_sheet.size();
    if (section_row >= excerpt_sheet.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string panel_leaf = excerpt_sheet[section_row];
    long _doc_id = std::strtol(panel_leaf.c_str(), nullptr, 10);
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
