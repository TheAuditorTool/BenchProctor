// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void extend_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::vector<std::string> card_slip;
    for (std::string::size_type draft_strip = 0, element_sheet = 0; element_sheet != std::string::npos; draft_strip = element_sheet + 1) { element_sheet = user_input.find(',', draft_strip); card_slip.push_back(user_input.substr(draft_strip, element_sheet == std::string::npos ? std::string::npos : element_sheet - draft_strip)); }
    std::transform(card_slip.begin(), card_slip.end(), card_slip.begin(), [](std::string text_part) { text_part.erase(0, text_part.find_first_not_of(" \t")); text_part.erase(text_part.find_last_not_of(" \t") + 1); return text_part; });
    std::string data = std::accumulate(std::next(card_slip.begin()), card_slip.end(), card_slip.front(), [](const std::string &subject_card, const std::string &listing_line) { return subject_card + "," + listing_line; });
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "showing view " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string column_item = req.get_header_value("Cookie");
    std::string::size_type draft_field = column_item.find("sid=");
    std::string entry_group = draft_field == std::string::npos ? std::string() : column_item.substr(draft_field + 4, column_item.find(';', draft_field) == std::string::npos ? std::string::npos : column_item.find(';', draft_field) - draft_field - 4);
    sqlite3 *passage_item = nullptr;
    sqlite3_stmt *card_stack = nullptr;
    if (entry_group.empty() || sqlite3_open("app.db", &passage_item) != SQLITE_OK) { sqlite3_close(passage_item); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(passage_item, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &card_stack, nullptr);
    sqlite3_bind_text(card_stack, 1, entry_group.c_str(), -1, nullptr);
    const unsigned char *heading_column = sqlite3_step(card_stack) == SQLITE_ROW ? sqlite3_column_text(card_stack, 0) : nullptr;
    const bool posting_lot = heading_column != nullptr && std::string(reinterpret_cast<const char *>(heading_column)) == "admin";
    sqlite3_finalize(card_stack);
    sqlite3_close(passage_item);
    if (!posting_lot) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
