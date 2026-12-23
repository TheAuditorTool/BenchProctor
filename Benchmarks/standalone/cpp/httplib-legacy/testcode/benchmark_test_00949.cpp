// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <map>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void confirm_segments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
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
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::map<std::string, std::string> content = {{"value", user_input}};
    const std::map<std::string, std::string> note_part = {{"value", ""}, {"mode", "plain"}};
    content.insert(note_part.begin(), note_part.end());
    std::string data = content["value"];
    std::string listing = req.get_header_value("Cookie");
    std::string::size_type sample = listing.find("sid=");
    std::string quote = sample == std::string::npos ? std::string() : listing.substr(sample + 4, listing.find(';', sample) == std::string::npos ? std::string::npos : listing.find(';', sample) - sample - 4);
    sqlite3 *note_lot = nullptr;
    sqlite3_stmt *fragment = nullptr;
    if (quote.empty() || sqlite3_open("app.db", &note_lot) != SQLITE_OK) { sqlite3_close(note_lot); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(note_lot, "SELECT d.id FROM documents d JOIN sessions s ON s.owner = d.owner WHERE s.sid = ? ORDER BY d.id", -1, &fragment, nullptr);
    sqlite3_bind_text(fragment, 1, quote.c_str(), -1, nullptr);
    std::vector<std::string> detail;
    while (sqlite3_step(fragment) == SQLITE_ROW) { const unsigned char *notice = sqlite3_column_text(fragment, 0); if (notice) detail.emplace_back(reinterpret_cast<const char *>(notice)); }
    sqlite3_finalize(fragment);
    sqlite3_close(note_lot);
    const bool posting_field = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t section_piece = posting_field ? static_cast<std::size_t>(std::stoul(data)) : detail.size();
    if (section_piece >= detail.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string title_page = detail[section_piece];
    long _doc_id = std::strtol(title_page.c_str(), nullptr, 10);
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
