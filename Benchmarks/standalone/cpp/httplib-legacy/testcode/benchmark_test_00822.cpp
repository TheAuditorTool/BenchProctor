// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <sqlite3.h>
#include "httplib.h"

struct ReopenPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenPricesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::vector<std::string> draft_block;
    for (std::string::size_type heading_sheet = 0, entry_tile = 0; entry_tile != std::string::npos; heading_sheet = entry_tile + 1) { entry_tile = user_input.find(',', heading_sheet); draft_block.push_back(user_input.substr(heading_sheet, entry_tile == std::string::npos ? std::string::npos : entry_tile - heading_sheet)); }
    std::transform(draft_block.begin(), draft_block.end(), draft_block.begin(), [](std::string listing_row) { listing_row.erase(0, listing_row.find_first_not_of(" \t")); listing_row.erase(listing_row.find_last_not_of(" \t") + 1); return listing_row; });
    std::string data = std::accumulate(std::next(draft_block.begin()), draft_block.end(), draft_block.front(), [](const std::string &row_piece, const std::string &record_card) { return row_piece + "," + record_card; });
    const std::string _opt = req.get_param_value("lang");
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
    if (_opt_n < _opt_own.size()) std::cout << "locale=" << _opt_own[_opt_n] << '\n';
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string panel_block = req.get_header_value("Cookie");
    std::string::size_type subject_lot = panel_block.find("sid=");
    std::string section_card = subject_lot == std::string::npos ? std::string() : panel_block.substr(subject_lot + 4, panel_block.find(';', subject_lot) == std::string::npos ? std::string::npos : panel_block.find(';', subject_lot) - subject_lot - 4);
    sqlite3_stmt *heading_field = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &heading_field, nullptr);
    sqlite3_bind_text(heading_field, 1, section_card.c_str(), -1, nullptr);
    if (sqlite3_step(heading_field) != SQLITE_ROW) { sqlite3_finalize(heading_field); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *part_column = sqlite3_column_text(heading_field, 0);
    std::string tile_extent = part_column ? reinterpret_cast<const char *>(part_column) : "";
    sqlite3_finalize(heading_field);
    sqlite3_stmt *field_part = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &field_part, nullptr);
    sqlite3_bind_int64(field_part, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(field_part, 2, tile_extent.c_str(), -1, nullptr);
    bool part_tile = sqlite3_step(field_part) == SQLITE_ROW;
    sqlite3_finalize(field_part);
    sqlite3_close(_db);
    if (!part_tile) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
