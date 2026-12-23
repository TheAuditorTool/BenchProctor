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

void pin_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    std::string segment = req.get_header_value("Cookie");
    std::string::size_type entry_group = segment.find("sid=");
    std::string item = entry_group == std::string::npos ? std::string() : segment.substr(entry_group + 4, segment.find(';', entry_group) == std::string::npos ? std::string::npos : segment.find(';', entry_group) - entry_group - 4);
    sqlite3_stmt *chunk = nullptr;
    sqlite3_prepare_v2(_db, "SELECT owner FROM sessions WHERE sid = ?", -1, &chunk, nullptr);
    sqlite3_bind_text(chunk, 1, item.c_str(), -1, nullptr);
    if (sqlite3_step(chunk) != SQLITE_ROW) { sqlite3_finalize(chunk); sqlite3_close(_db); res.status = 401; res.set_content("no session", "text/plain"); return; }
    const unsigned char *extent = sqlite3_column_text(chunk, 0);
    std::string memo_line = extent ? reinterpret_cast<const char *>(extent) : "";
    sqlite3_finalize(chunk);
    sqlite3_stmt *sheet = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &sheet, nullptr);
    sqlite3_bind_int64(sheet, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(sheet, 2, memo_line.c_str(), -1, nullptr);
    bool page = sqlite3_step(sheet) == SQLITE_ROW;
    sqlite3_finalize(sheet);
    sqlite3_close(_db);
    if (!page) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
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
