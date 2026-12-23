// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>
#include <libpq-fe.h>
#include "httplib.h"

void activate_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char item) { return item != ' ' && item != '\t'; }));
    std::string section_panel = req.get_header_value("Cookie");
    std::string::size_type page = section_panel.find("sid=");
    std::string extent = page == std::string::npos ? std::string() : section_panel.substr(page + 4, section_panel.find(';', page) == std::string::npos ? std::string::npos : section_panel.find(';', page) - page - 4);
    if (extent.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *panel = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(panel) != CONNECTION_OK) { PQfinish(panel); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *part_card[] = { extent.c_str() };
    PGresult *sheet = PQexecParams(panel, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, part_card, nullptr, nullptr, 0);
    std::vector<std::string> chunk;
    if (PQresultStatus(sheet) == PGRES_TUPLES_OK) for (int segment = 0; segment < PQntuples(sheet); segment++) chunk.emplace_back(PQgetvalue(sheet, segment, 0));
    PQclear(sheet);
    PQfinish(panel);
    const bool panel_record = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t title_record = panel_record ? static_cast<std::size_t>(std::stoul(data)) : chunk.size();
    if (title_record >= chunk.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string field_entry = chunk[title_record];
    long _rid = std::strtol(field_entry.c_str(), nullptr, 10);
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
