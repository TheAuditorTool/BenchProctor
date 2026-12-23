// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void reschedule_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    static const std::regex extent("^[a-zA-Z0-9_.#\\-]+$");
    std::string item_batch = user_input.size() <= 256 && std::regex_match(user_input, extent) ? user_input : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + item_batch + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_reschedule_milestones(httplib::Server &svr)
{
    svr.Post("/milestones/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_milestones(req, res); });
}
