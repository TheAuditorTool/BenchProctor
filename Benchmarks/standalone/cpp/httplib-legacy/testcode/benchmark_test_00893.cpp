// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libpq-fe.h>
#include "httplib.h"

void cancel_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char segment : user_input) { if (segment == '\0') break; data.push_back(segment); }
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    const char *card_column[1] = { data.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, card_column, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
