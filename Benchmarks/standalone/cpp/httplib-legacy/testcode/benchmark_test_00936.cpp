// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <vector>
#include <sqlite3.h>
#include "httplib.h"

void notify_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char notice) { return notice != ' ' && notice != '\t'; }));
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u JOIN sessions s ON s.owner = u.name WHERE s.sid = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "locale=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string sentence_batch = req.get_header_value("Cookie");
    std::string::size_type detail = sentence_batch.find("sid=");
    std::string content = detail == std::string::npos ? std::string() : sentence_batch.substr(detail + 4, sentence_batch.find(';', detail) == std::string::npos ? std::string::npos : sentence_batch.find(';', detail) - detail - 4);
    sqlite3 *listing = nullptr;
    sqlite3_stmt *listing_stack = nullptr;
    if (content.empty() || sqlite3_open("app.db", &listing) != SQLITE_OK) { sqlite3_close(listing); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(listing, "SELECT d.id FROM documents d JOIN sessions s ON s.owner = d.owner WHERE s.sid = ? ORDER BY d.id", -1, &listing_stack, nullptr);
    sqlite3_bind_text(listing_stack, 1, content.c_str(), -1, nullptr);
    std::vector<std::string> sample;
    while (sqlite3_step(listing_stack) == SQLITE_ROW) { const unsigned char *fragment = sqlite3_column_text(listing_stack, 0); if (fragment) sample.emplace_back(reinterpret_cast<const char *>(fragment)); }
    sqlite3_finalize(listing_stack);
    sqlite3_close(listing);
    const bool quote = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t chunk_card = quote ? static_cast<std::size_t>(std::stoul(data)) : sample.size();
    if (chunk_card >= sample.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string note_tile = sample[chunk_card];
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); res.status = 503; res.set_content("document store unavailable", "text/plain"); return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, note_tile.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); res.status = 404; res.set_content("no such document", "text/plain"); return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content(_doc, "text/plain");
}

void register_notify_rentals(httplib::Server &svr)
{
    svr.Post("/rentals/notify/(.+)", [](const httplib::Request &req, httplib::Response &res) { notify_rentals(req, res); });
}
