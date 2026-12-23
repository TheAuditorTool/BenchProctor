// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <libpq-fe.h>
#include "httplib.h"

void settle_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    const int listing = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(listing > 0 ? static_cast<std::string::size_type>(listing) : 0, '\0');
    if (listing > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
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

void register_settle_assets(httplib::Server &svr)
{
    svr.Post("/assets/settle", [](const httplib::Request &req, httplib::Response &res) { settle_assets(req, res); });
}
