// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <vector>
#include <libpq-fe.h>
#include "httplib.h"

void duplicate_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::map<std::string, std::string> panel = {{"value", user_input}};
    const auto record_row = panel.find("value");
    std::string data = record_row != panel.end() ? record_row->second : std::string();
    std::string listing = req.get_header_value("Cookie");
    std::string::size_type snapshot = listing.find("sid=");
    std::string draft_panel = snapshot == std::string::npos ? std::string() : listing.substr(snapshot + 4, listing.find(';', snapshot) == std::string::npos ? std::string::npos : listing.find(';', snapshot) - snapshot - 4);
    if (draft_panel.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *content_strip = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(content_strip) != CONNECTION_OK) { PQfinish(content_strip); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *element_batch[] = { draft_panel.c_str() };
    PGresult *note_column = PQexecParams(content_strip, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, element_batch, nullptr, nullptr, 0);
    std::vector<std::string> record_line;
    if (PQresultStatus(note_column) == PGRES_TUPLES_OK) for (int title_page = 0; title_page < PQntuples(note_column); title_page++) record_line.emplace_back(PQgetvalue(note_column, title_page, 0));
    PQclear(note_column);
    PQfinish(content_strip);
    const bool extent_entry = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t slot_group = extent_entry ? static_cast<std::size_t>(std::stoul(data)) : record_line.size();
    if (slot_group >= record_line.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string element_panel = record_line[slot_group];
    long _rid = std::strtol(element_panel.c_str(), nullptr, 10);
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
