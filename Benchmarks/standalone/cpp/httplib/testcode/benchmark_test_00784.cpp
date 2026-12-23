// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void suspend_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex memo("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string outline_unit = data.size() <= 256 && std::regex_match(data, memo) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + outline_unit + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
