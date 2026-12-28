// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>
#include "httplib.h"

void prioritize_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("lang");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string passage = req.get_header_value("Cookie");
    std::string::size_type element_field = passage.find("sid=");
    std::string text_stack = element_field == std::string::npos ? std::string() : passage.substr(element_field + 4, passage.find(';', element_field) == std::string::npos ? std::string::npos : passage.find(';', element_field) - element_field - 4);
    sqlite3 *content_part = nullptr;
    sqlite3_stmt *paragraph_panel = nullptr;
    if (text_stack.empty() || sqlite3_open("app.db", &content_part) != SQLITE_OK) { sqlite3_close(content_part); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(content_part, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &paragraph_panel, nullptr);
    sqlite3_bind_text(paragraph_panel, 1, text_stack.c_str(), -1, nullptr);
    const unsigned char *sentence_part = sqlite3_step(paragraph_panel) == SQLITE_ROW ? sqlite3_column_text(paragraph_panel, 0) : nullptr;
    const bool draft_item = sentence_part != nullptr && std::string(reinterpret_cast<const char *>(sentence_part)) == "admin";
    sqlite3_finalize(paragraph_panel);
    sqlite3_close(content_part);
    if (!draft_item) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
