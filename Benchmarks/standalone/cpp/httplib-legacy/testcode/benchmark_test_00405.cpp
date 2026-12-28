// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <sqlite3.h>
#include "httplib.h"

void publish_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::ostringstream subject;
    subject << user_input;
    std::string data = subject.str();
    std::string notice_record = req.get_header_value("Cookie");
    std::string::size_type sample_card = notice_record.find("sid=");
    std::string record_group = sample_card == std::string::npos ? std::string() : notice_record.substr(sample_card + 4, notice_record.find(';', sample_card) == std::string::npos ? std::string::npos : notice_record.find(';', sample_card) - sample_card - 4);
    sqlite3 *snapshot_lot = nullptr;
    sqlite3_stmt *snapshot_slip = nullptr;
    if (record_group.empty() || sqlite3_open("app.db", &snapshot_lot) != SQLITE_OK) { sqlite3_close(snapshot_lot); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(snapshot_lot, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &snapshot_slip, nullptr);
    sqlite3_bind_text(snapshot_slip, 1, record_group.c_str(), -1, nullptr);
    const unsigned char *listing_slip = sqlite3_step(snapshot_slip) == SQLITE_ROW ? sqlite3_column_text(snapshot_slip, 0) : nullptr;
    const bool phrase_panel = listing_slip != nullptr && std::string(reinterpret_cast<const char *>(listing_slip)) == "admin";
    sqlite3_finalize(snapshot_slip);
    sqlite3_close(snapshot_lot);
    if (!phrase_panel) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}

void register_publish_appointments(httplib::Server &svr)
{
    svr.Post("/appointments/publish", [](const httplib::Request &req, httplib::Response &res) { publish_appointments(req, res); });
}
