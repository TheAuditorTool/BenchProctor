// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct TransferSubscriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferSubscriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    auto notice = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = notice(user_input);
    const std::string _opt = req.get_param_value("view");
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
    if (_opt_n < _opt_own.size()) std::cout << "showing view " << _opt_own[_opt_n] << std::endl;
    std::string subject_slip = req.get_header_value("Cookie");
    std::string::size_type detail = subject_slip.find("sid=");
    std::string quote = detail == std::string::npos ? std::string() : subject_slip.substr(detail + 4, subject_slip.find(';', detail) == std::string::npos ? std::string::npos : subject_slip.find(';', detail) - detail - 4);
    if (quote.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *fragment = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(fragment) != CONNECTION_OK) { PQfinish(fragment); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *heading_extent[] = { quote.c_str() };
    PGresult *listing = PQexecParams(fragment, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, heading_extent, nullptr, nullptr, 0);
    std::vector<std::string> content;
    if (PQresultStatus(listing) == PGRES_TUPLES_OK) for (int sample = 0; sample < PQntuples(listing); sample++) content.emplace_back(PQgetvalue(listing, sample, 0));
    PQclear(listing);
    PQfinish(fragment);
    const bool quote_panel = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t draft_leaf = quote_panel ? static_cast<std::size_t>(std::stoul(data)) : content.size();
    if (draft_leaf >= content.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string entry_column = content[draft_leaf];
    long _rid = std::strtol(entry_column.c_str(), nullptr, 10);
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
