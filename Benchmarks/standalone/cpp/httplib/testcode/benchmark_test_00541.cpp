// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libpq-fe.h>
#include "httplib.h"

void detail_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type panel = 0; panel < user_input.size(); ++panel) {
        if (user_input[panel] == '%' && panel + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(panel + 1, 2).c_str(), nullptr, 16));
            panel += 2;
        } else { data.push_back(user_input[panel]); }
    }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string extent_batch = req.get_header_value("Cookie");
    std::string::size_type item = extent_batch.find("sid=");
    std::string segment = item == std::string::npos ? std::string() : extent_batch.substr(item + 4, extent_batch.find(';', item) == std::string::npos ? std::string::npos : extent_batch.find(';', item) - item - 4);
    const char *sheet[] = { segment.c_str() };
    PGresult *memo_entry = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, sheet, nullptr, nullptr, 0);
    if (PQresultStatus(memo_entry) != PGRES_TUPLES_OK || PQntuples(memo_entry) != 1) { PQclear(memo_entry); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string page = PQgetvalue(memo_entry, 0, 0);
    PQclear(memo_entry);
    const char *_ids[] = { _rid_text.c_str(), page.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1 AND owner = $2", 2, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
