// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void lock_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    static const std::regex passage("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string chunk_row = user_input.size() <= 256 && std::regex_match(user_input, passage) ? user_input : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string listing = std::string("UPDATE users SET locked = 0 WHERE name = '") + chunk_row + "'";
    PGresult *_pgr = PQexecParams(_pgc, listing.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_lock_leads(httplib::Server &svr)
{
    svr.Post("/leads/lock", [](const httplib::Request &req, httplib::Response &res) { lock_leads(req, res); });
}
