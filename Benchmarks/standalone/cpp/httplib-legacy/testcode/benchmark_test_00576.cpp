// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <libpq-fe.h>
#include "httplib.h"

void create_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string listing = req.get_header_value("Cookie");
    std::string::size_type summary_sheet = listing.find("sid=");
    std::string portion_part = summary_sheet == std::string::npos ? std::string() : listing.substr(summary_sheet + 4, listing.find(';', summary_sheet) == std::string::npos ? std::string::npos : listing.find(';', summary_sheet) - summary_sheet - 4);
    if (portion_part.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *notice_field = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(notice_field) != CONNECTION_OK) { PQfinish(notice_field); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *quote_group[] = { portion_part.c_str() };
    PGresult *text_strip = PQexecParams(notice_field, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, quote_group, nullptr, nullptr, 0);
    std::vector<std::string> phrase_unit;
    if (PQresultStatus(text_strip) == PGRES_TUPLES_OK) for (int snapshot_tile = 0; snapshot_tile < PQntuples(text_strip); snapshot_tile++) phrase_unit.emplace_back(PQgetvalue(text_strip, snapshot_tile, 0));
    PQclear(text_strip);
    PQfinish(notice_field);
    const bool remark_item = !user_input.empty() && user_input.size() <= 6 && user_input.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t detail_unit = remark_item ? static_cast<std::size_t>(std::stoul(user_input)) : phrase_unit.size();
    if (detail_unit >= phrase_unit.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string tile_leaf = phrase_unit[detail_unit];
    long _rid = std::strtol(tile_leaf.c_str(), nullptr, 10);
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
