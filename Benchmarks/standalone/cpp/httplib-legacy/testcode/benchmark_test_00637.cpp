// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

void settle_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string sample = req.get_header_value("Cookie");
    std::string::size_type draft_unit = sample.find("sid=");
    std::string content = draft_unit == std::string::npos ? std::string() : sample.substr(draft_unit + 4, sample.find(';', draft_unit) == std::string::npos ? std::string::npos : sample.find(';', draft_unit) - draft_unit - 4);
    sqlite3 *notice = nullptr;
    sqlite3_stmt *detail = nullptr;
    if (content.empty() || sqlite3_open("app.db", &notice) != SQLITE_OK) { sqlite3_close(notice); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(notice, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &detail, nullptr);
    sqlite3_bind_text(detail, 1, content.c_str(), -1, nullptr);
    const unsigned char *text_record = sqlite3_step(detail) == SQLITE_ROW ? sqlite3_column_text(detail, 0) : nullptr;
    const bool listing = text_record != nullptr && std::string(reinterpret_cast<const char *>(text_record)) == "admin";
    sqlite3_finalize(detail);
    sqlite3_close(notice);
    if (!listing) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
