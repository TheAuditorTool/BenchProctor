// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libpq-fe.h>
#include "httplib.h"

void rate_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const int topic = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(topic > 0 ? static_cast<std::string::size_type>(topic) : 0, '\0');
    if (topic > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    const char *memo_card[1] = { data.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, memo_card, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
