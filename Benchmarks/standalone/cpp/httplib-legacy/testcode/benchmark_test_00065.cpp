// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct BookletExtent { virtual std::string collect_sheet() const = 0; virtual ~BookletExtent() = default; };
struct TabletEntry : BookletExtent { std::string quote; explicit TabletEntry(const std::string &cell_slip) : quote(cell_slip) {} std::string collect_sheet() const override { return quote; } };
struct DuplicateRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    TabletEntry sample(user_input);
    const BookletExtent &content = sample;
    std::string data = content.collect_sheet();
    std::string notice = req.get_header_value("Cookie");
    std::string::size_type clause_field = notice.find("sid=");
    std::string listing = clause_field == std::string::npos ? std::string() : notice.substr(clause_field + 4, notice.find(';', clause_field) == std::string::npos ? std::string::npos : notice.find(';', clause_field) - clause_field - 4);
    sqlite3 *fragment = nullptr;
    sqlite3_stmt *detail = nullptr;
    if (listing.empty() || sqlite3_open("app.db", &fragment) != SQLITE_OK) { sqlite3_close(fragment); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    sqlite3_prepare_v2(fragment, "SELECT u.role FROM sessions s JOIN users u ON u.name = s.owner WHERE s.sid = ?", -1, &detail, nullptr);
    sqlite3_bind_text(detail, 1, listing.c_str(), -1, nullptr);
    const unsigned char *block_unit = sqlite3_step(detail) == SQLITE_ROW ? sqlite3_column_text(detail, 0) : nullptr;
    const bool snapshot_column = block_unit != nullptr && std::string(reinterpret_cast<const char *>(block_unit)) == "admin";
    sqlite3_finalize(detail);
    sqlite3_close(fragment);
    if (!snapshot_column) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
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
