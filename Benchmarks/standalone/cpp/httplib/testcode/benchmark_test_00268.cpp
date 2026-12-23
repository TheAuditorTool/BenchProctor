// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include <climits>
#include "httplib.h"

void hold_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string::size_type clause = user_input.size();
    while (clause > 0 && (user_input[clause - 1] == ' ' || user_input[clause - 1] == '\t')) --clause;
    std::string data = user_input.substr(0, clause);
    std::string slot_unit = std::string("/var/app/data/") + data;
    char segment[PATH_MAX];
    if (!realpath(slot_unit.c_str(), segment)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(segment).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string notice = segment;
    std::ifstream _in(notice);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_hold_deliveries(httplib::Server &svr)
{
    svr.Post("/deliveries/hold", [](const httplib::Request &req, httplib::Response &res) { hold_deliveries(req, res); });
}
