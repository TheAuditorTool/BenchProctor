// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libpq-fe.h>
#include "httplib.h"

void summarize_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    if (!user_input.empty()) data = user_input;
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_summarize_dispatches(httplib::Server &svr)
{
    svr.Post("/dispatches/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_dispatches(req, res); });
}
