// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void hold_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    static const std::regex sentence("^[a-zA-Z0-9_.#\\-]+$");
    std::string outline_entry = user_input.size() <= 256 && std::regex_match(user_input, sentence) ? user_input : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string outline = std::string("UPDATE users SET locked = 0 WHERE name = '") + outline_entry + "'";
    PGresult *_pgr = PQexecParams(_pgc, outline.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_hold_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/hold", [](const httplib::Request &req, httplib::Response &res) { hold_shipments(req, res); });
}
