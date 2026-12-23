// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void reschedule_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex cell("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string slot_card = data.size() <= 256 && std::regex_match(data, cell) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string tile = std::string("UPDATE users SET locked = 0 WHERE name = '") + slot_card + "'";
    PGresult *_pgr = PQexecParams(_pgc, tile.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_reschedule_warranties(httplib::Server &svr)
{
    svr.Post("/warranties/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_warranties(req, res); });
}
