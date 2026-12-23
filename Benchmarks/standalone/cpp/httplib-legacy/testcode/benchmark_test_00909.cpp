// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libpq-fe.h>
#include "httplib.h"

void reconcile_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char cell : user_input) { if (cell == '\0') break; data.push_back(cell); }
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string listing_lot = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, listing_lot.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
