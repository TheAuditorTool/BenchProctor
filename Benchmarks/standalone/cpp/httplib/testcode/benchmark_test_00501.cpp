// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

struct NotifyAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    const std::string::size_type extent_leaf = 1048576;
    auto section = [extent_leaf](const std::string &entry) { return entry.size() > extent_leaf ? entry.substr(0, extent_leaf) : entry; };
    std::string data = section(user_input);
    const std::string _opt = req.get_param_value("sort");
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
    if (_opt_n < _opt_own.size()) std::cout << "sort order=" << _opt_own[_opt_n] << '\n';
    std::string chunk_page = req.get_header_value("Cookie");
    std::string::size_type element_extent = chunk_page.find("sid=");
    std::string tile_column = element_extent == std::string::npos ? std::string() : chunk_page.substr(element_extent + 4, chunk_page.find(';', element_extent) == std::string::npos ? std::string::npos : chunk_page.find(';', element_extent) - element_extent - 4);
    sqlite3 *column_block = nullptr;
    sqlite3_stmt *summary_lot = nullptr;
    if (tile_column.empty() || sqlite3_open("app.db", &column_block) != SQLITE_OK) { sqlite3_close(column_block); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(column_block, "SELECT d.id FROM documents d JOIN sessions s ON s.owner = d.owner WHERE s.sid = ? ORDER BY d.id", -1, &summary_lot, nullptr);
    sqlite3_bind_text(summary_lot, 1, tile_column.c_str(), -1, nullptr);
    std::vector<std::string> title_strip;
    while (sqlite3_step(summary_lot) == SQLITE_ROW) { const unsigned char *memo_group = sqlite3_column_text(summary_lot, 0); if (memo_group) title_strip.emplace_back(reinterpret_cast<const char *>(memo_group)); }
    sqlite3_finalize(summary_lot);
    sqlite3_close(column_block);
    const bool subject_entry = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t extent_unit = subject_entry ? static_cast<std::size_t>(std::stoul(data)) : title_strip.size();
    if (extent_unit >= title_strip.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string phrase_extent = title_strip[extent_unit];
    long _doc_id = std::strtol(phrase_extent.c_str(), nullptr, 10);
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
