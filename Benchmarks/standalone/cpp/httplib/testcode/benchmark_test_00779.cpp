// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void merge_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex chunk("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string section_batch = data.size() <= 256 && std::regex_match(data, chunk) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string caption = std::string("UPDATE users SET locked = 0 WHERE name = '") + section_batch + "'";
    PGresult *_pgr = PQexecParams(_pgc, caption.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_merge_claims(httplib::Server &svr)
{
    svr.Post("/claims/merge", [](const httplib::Request &req, httplib::Response &res) { merge_claims(req, res); });
}
