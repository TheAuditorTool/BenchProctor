// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct EstimateTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string entry = req.get_header_value("Cookie");
    std::string::size_type item_unit = entry.find("sid=");
    std::string notice_lot = item_unit == std::string::npos ? std::string() : entry.substr(item_unit + 4, entry.find(';', item_unit) == std::string::npos ? std::string::npos : entry.find(';', item_unit) - item_unit - 4);
    sqlite3 *page_column = nullptr;
    sqlite3_stmt *caption_record = nullptr;
    if (notice_lot.empty() || sqlite3_open("app.db", &page_column) != SQLITE_OK) { sqlite3_close(page_column); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(page_column, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &caption_record, nullptr);
    sqlite3_bind_text(caption_record, 1, notice_lot.c_str(), -1, nullptr);
    const unsigned char *notice_tile = sqlite3_step(caption_record) == SQLITE_ROW ? sqlite3_column_text(caption_record, 0) : nullptr;
    const bool fragment_lot = notice_tile != nullptr && std::string(reinterpret_cast<const char *>(notice_tile)) == "admin";
    sqlite3_finalize(caption_record);
    sqlite3_close(page_column);
    if (!fragment_lot) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
