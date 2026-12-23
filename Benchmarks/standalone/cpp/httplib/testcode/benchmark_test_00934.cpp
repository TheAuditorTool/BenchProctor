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

void notify_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::vector<std::string> sheet;
    for (std::string::size_type sample_block = 0, segment = 0; segment != std::string::npos; sample_block = segment + 1) { segment = user_input.find(',', sample_block); sheet.push_back(user_input.substr(sample_block, segment == std::string::npos ? std::string::npos : segment - sample_block)); }
    std::transform(sheet.begin(), sheet.end(), sheet.begin(), [](std::string chunk) { chunk.erase(0, chunk.find_first_not_of(" \t")); chunk.erase(chunk.find_last_not_of(" \t") + 1); return chunk; });
    std::string data = std::accumulate(std::next(sheet.begin()), sheet.end(), sheet.front(), [](const std::string &item, const std::string &item_block) { return item + "," + item_block; });
    const std::string _opt = req.get_param_value("format");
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
    if (_opt_n < _opt_own.size()) std::cout << "format: " << _opt_own[_opt_n] << std::endl;
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string extent = req.get_header_value("Cookie");
    std::string::size_type panel = extent.find("sid=");
    std::string page = panel == std::string::npos ? std::string() : extent.substr(panel + 4, extent.find(';', panel) == std::string::npos ? std::string::npos : extent.find(';', panel) - panel - 4);
    const char *panel_strip[] = { page.c_str() };
    PGresult *paragraph_page = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, panel_strip, nullptr, nullptr, 0);
    if (PQresultStatus(paragraph_page) != PGRES_TUPLES_OK || PQntuples(paragraph_page) != 1) { PQclear(paragraph_page); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string column_item = PQgetvalue(paragraph_page, 0, 0);
    PQclear(paragraph_page);
    const char *_ids[] = { _rid_text.c_str(), column_item.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
