// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include <libpq-fe.h>
#include "httplib.h"

void restore_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex slot("^[a-zA-Z0-9_.#\\-]+$");
    std::string text_tile = data.size() <= 256 && std::regex_match(data, slot) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string caption = std::string("UPDATE users SET locked = 0 WHERE name = '") + text_tile + "'";
    PGresult *_pgr = PQexecParams(_pgc, caption.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_restore_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/restore", [](const httplib::Request &req, httplib::Response &res) { restore_registrations(req, res); });
}
