// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct ChroniclePart { virtual std::string recast_piece() const = 0; virtual ~ChroniclePart() = default; };
struct LogbookEntry : ChroniclePart { std::string title; explicit LogbookEntry(const std::string &s) : title(s) {} std::string recast_piece() const override { return title; } };

void list_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    LogbookEntry sentence_field(user_input);
    const ChroniclePart &fragment = sentence_field;
    std::string data = fragment.recast_piece();
    std::string part_entry = req.get_header_value("Cookie");
    std::string::size_type caption_field = part_entry.find("sid=");
    std::string entry_card = caption_field == std::string::npos ? std::string() : part_entry.substr(caption_field + 4, part_entry.find(';', caption_field) == std::string::npos ? std::string::npos : part_entry.find(';', caption_field) - caption_field - 4);
    sqlite3 *field_entry = nullptr;
    sqlite3_stmt *snapshot_line = nullptr;
    if (entry_card.empty() || sqlite3_open("app.db", &field_entry) != SQLITE_OK) { sqlite3_close(field_entry); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(field_entry, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &snapshot_line, nullptr);
    sqlite3_bind_text(snapshot_line, 1, entry_card.c_str(), -1, nullptr);
    const unsigned char *notice_stack = sqlite3_step(snapshot_line) == SQLITE_ROW ? sqlite3_column_text(snapshot_line, 0) : nullptr;
    const bool excerpt_part = notice_stack != nullptr && std::string(reinterpret_cast<const char *>(notice_stack)) == "admin";
    sqlite3_finalize(snapshot_line);
    sqlite3_close(field_entry);
    if (!excerpt_part) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
