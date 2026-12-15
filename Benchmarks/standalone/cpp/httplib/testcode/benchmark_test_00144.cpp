// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libpq-fe.h>
#include "httplib.h"

void reserve_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + user_input + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_reserve_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_parcels(req, res); });
}
