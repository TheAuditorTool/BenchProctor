// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void summarize_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_header_value("Accept-Language");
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
    std::string panel = req.get_header_value("Cookie");
    std::string::size_type sentence_item = panel.find("sid=");
    std::string chunk_line = sentence_item == std::string::npos ? std::string() : panel.substr(sentence_item + 4, panel.find(';', sentence_item) == std::string::npos ? std::string::npos : panel.find(';', sentence_item) - sentence_item - 4);
    sqlite3 *notice_strip = nullptr;
    sqlite3_stmt *block_batch = nullptr;
    if (chunk_line.empty() || sqlite3_open("app.db", &notice_strip) != SQLITE_OK) { sqlite3_close(notice_strip); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(notice_strip, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &block_batch, nullptr);
    sqlite3_bind_text(block_batch, 1, chunk_line.c_str(), -1, nullptr);
    const unsigned char *block_page = sqlite3_step(block_batch) == SQLITE_ROW ? sqlite3_column_text(block_batch, 0) : nullptr;
    const bool fragment_strip = block_page != nullptr && std::string(reinterpret_cast<const char *>(block_page)) == "admin";
    sqlite3_finalize(block_batch);
    sqlite3_close(notice_strip);
    if (!fragment_strip) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1", 1, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 1, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
