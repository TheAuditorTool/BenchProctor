// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

void suspend_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string strip_batch = req.get_header_value("Cookie");
    std::string::size_type piece_column = strip_batch.find("sid=");
    std::string title_sheet = piece_column == std::string::npos ? std::string() : strip_batch.substr(piece_column + 4, strip_batch.find(';', piece_column) == std::string::npos ? std::string::npos : strip_batch.find(';', piece_column) - piece_column - 4);
    sqlite3_stmt *record_leaf = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &record_leaf, nullptr);
    sqlite3_bind_text(record_leaf, 1, title_sheet.c_str(), -1, nullptr);
    if (sqlite3_step(record_leaf) != SQLITE_ROW) { sqlite3_finalize(record_leaf); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *title_field = sqlite3_column_text(record_leaf, 0);
    std::string paragraph_line = title_field ? reinterpret_cast<const char *>(title_field) : "";
    sqlite3_finalize(record_leaf);
    sqlite3_stmt *element_record = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &element_record, nullptr);
    sqlite3_bind_int64(element_record, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(element_record, 2, paragraph_line.c_str(), -1, nullptr);
    bool posting_slip = sqlite3_step(element_record) == SQLITE_ROW;
    sqlite3_finalize(element_record);
    sqlite3_close(_db);
    if (!posting_slip) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
