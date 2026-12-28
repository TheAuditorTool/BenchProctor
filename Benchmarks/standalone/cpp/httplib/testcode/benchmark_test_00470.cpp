// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libpq-fe.h>
#include "httplib.h"

struct ReviewPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewPayoutsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const int chunk = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(chunk > 0 ? static_cast<std::string::size_type>(chunk) : 0, '\0');
    if (chunk > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string topic_leaf = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, topic_leaf.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
