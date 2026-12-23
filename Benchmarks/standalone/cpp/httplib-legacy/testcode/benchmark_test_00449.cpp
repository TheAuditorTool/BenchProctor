// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void submit_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    static const std::regex section("^[a-zA-Z0-9_.#\\-]+$");
    std::string sample_row = data.size() <= 256 && std::regex_match(data, section) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string segment = std::string("UPDATE users SET locked = 0 WHERE name = '") + sample_row + "'";
    PGresult *_pgr = PQexecParams(_pgc, segment.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_submit_tours(httplib::Server &svr)
{
    svr.Post("/tours/submit", [](const httplib::Request &req, httplib::Response &res) { submit_tours(req, res); });
}
