// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <libpq-fe.h>
#include "httplib.h"

void extend_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string listing = req.get_header_value("Cookie");
    std::string::size_type note_lot = listing.find("sid=");
    std::string detail = note_lot == std::string::npos ? std::string() : listing.substr(note_lot + 4, listing.find(';', note_lot) == std::string::npos ? std::string::npos : listing.find(';', note_lot) - note_lot - 4);
    if (detail.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *notice = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(notice) != CONNECTION_OK) { PQfinish(notice); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *content[] = { detail.c_str() };
    PGresult *quote_page = PQexecParams(notice, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, content, nullptr, nullptr, 0);
    std::vector<std::string> quote;
    if (PQresultStatus(quote_page) == PGRES_TUPLES_OK) for (int sample = 0; sample < PQntuples(quote_page); sample++) quote.emplace_back(PQgetvalue(quote_page, sample, 0));
    PQclear(quote_page);
    PQfinish(notice);
    const bool fragment = !user_input.empty() && user_input.size() <= 6 && user_input.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t element_page = fragment ? static_cast<std::size_t>(std::stoul(user_input)) : quote.size();
    if (element_page >= quote.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string caption_block = quote[element_page];
    long _rid = std::strtol(caption_block.c_str(), nullptr, 10);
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
