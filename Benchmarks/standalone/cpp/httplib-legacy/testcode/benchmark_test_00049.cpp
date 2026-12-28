// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include <libpq-fe.h>
#include "httplib.h"

struct ResumeCreditsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeCreditsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string heading_sheet = req.get_header_value("Cookie");
    std::string::size_type sheet_stack = heading_sheet.find("sid=");
    std::string tile_block = sheet_stack == std::string::npos ? std::string() : heading_sheet.substr(sheet_stack + 4, heading_sheet.find(';', sheet_stack) == std::string::npos ? std::string::npos : heading_sheet.find(';', sheet_stack) - sheet_stack - 4);
    const char *cell_slip[] = { tile_block.c_str() };
    PGresult *sample_line = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, cell_slip, nullptr, nullptr, 0);
    if (PQresultStatus(sample_line) != PGRES_TUPLES_OK || PQntuples(sample_line) != 1) { PQclear(sample_line); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string memo_slip = PQgetvalue(sample_line, 0, 0);
    PQclear(sample_line);
    const char *_ids[] = { _rid_text.c_str(), memo_slip.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
