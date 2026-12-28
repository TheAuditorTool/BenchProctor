// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void tally_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    data.reserve(user_input.size());
    for (char listing : user_input) { if (listing == '\0') break; data.push_back(listing); }
    static const std::regex sheet_stack("^[a-zA-Z0-9_.#\\-]+$");
    std::string sheet = data.size() <= 256 && std::regex_match(data, sheet_stack) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string outline = std::string("UPDATE users SET locked = 0 WHERE name = '") + sheet + "'";
    PGresult *_pgr = PQexecParams(_pgc, outline.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_tally_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/tally", [](const httplib::Request &req, httplib::Response &res) { tally_drivers(req, res); });
}
