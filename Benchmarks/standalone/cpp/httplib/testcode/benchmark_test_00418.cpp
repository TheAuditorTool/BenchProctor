// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct PriceTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceTimesheetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const int segment = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment > 0 ? static_cast<std::string::size_type>(segment) : 0, '\0');
    if (segment > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p JOIN sessions s ON s.owner = p.owner WHERE s.sid = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "showing locale " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string subject_entry = req.get_header_value("Cookie");
    std::string::size_type page = subject_entry.find("sid=");
    std::string sheet = page == std::string::npos ? std::string() : subject_entry.substr(page + 4, subject_entry.find(';', page) == std::string::npos ? std::string::npos : subject_entry.find(';', page) - page - 4);
    if (sheet.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *extent = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(extent) != CONNECTION_OK) { PQfinish(extent); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *segment_item[] = { sheet.c_str() };
    PGresult *chunk = PQexecParams(extent, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, segment_item, nullptr, nullptr, 0);
    std::vector<std::string> item;
    if (PQresultStatus(chunk) == PGRES_TUPLES_OK) for (int panel = 0; panel < PQntuples(chunk); panel++) item.emplace_back(PQgetvalue(chunk, panel, 0));
    PQclear(chunk);
    PQfinish(extent);
    const bool entry_card = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t remark_slip = entry_card ? static_cast<std::size_t>(std::stoul(data)) : item.size();
    if (remark_slip >= item.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string detail_sheet = item[remark_slip];
    long _rid = std::strtol(detail_sheet.c_str(), nullptr, 10);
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
