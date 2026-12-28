// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

struct JournalExtent { virtual std::string collect_card() const = 0; virtual ~JournalExtent() = default; };
struct RosterEntry : JournalExtent { std::string column_row; explicit RosterEntry(const std::string &draft) : column_row(draft) {} std::string collect_card() const override { return column_row; } };

void approve_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    RosterEntry remark_strip(user_input);
    const JournalExtent &cell_piece = remark_strip;
    std::string data = cell_piece.collect_card();
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string row_slip = req.get_header_value("Cookie");
    std::string::size_type chunk_line = row_slip.find("sid=");
    std::string listing_lot = chunk_line == std::string::npos ? std::string() : row_slip.substr(chunk_line + 4, row_slip.find(';', chunk_line) == std::string::npos ? std::string::npos : row_slip.find(';', chunk_line) - chunk_line - 4);
    sqlite3_stmt *remark_extent = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &remark_extent, nullptr);
    sqlite3_bind_text(remark_extent, 1, listing_lot.c_str(), -1, nullptr);
    if (sqlite3_step(remark_extent) != SQLITE_ROW) { sqlite3_finalize(remark_extent); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *column_panel = sqlite3_column_text(remark_extent, 0);
    std::string subject_stack = column_panel ? reinterpret_cast<const char *>(column_panel) : "";
    sqlite3_finalize(remark_extent);
    sqlite3_stmt *sentence_leaf = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &sentence_leaf, nullptr);
    sqlite3_bind_int64(sentence_leaf, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(sentence_leaf, 2, subject_stack.c_str(), -1, nullptr);
    bool piece_strip = sqlite3_step(sentence_leaf) == SQLITE_ROW;
    sqlite3_finalize(sentence_leaf);
    sqlite3_close(_db);
    if (!piece_strip) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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

void register_approve_purchases(httplib::Server &svr)
{
    svr.Post("/purchases/approve", [](const httplib::Request &req, httplib::Response &res) { approve_purchases(req, res); });
}
