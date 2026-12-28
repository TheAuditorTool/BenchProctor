// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void archive_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string::size_type sheet = user_input.size();
    while (sheet > 0 && (user_input[sheet - 1] == ' ' || user_input[sheet - 1] == '\t')) --sheet;
    std::string data = user_input.substr(0, sheet);
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}

void register_archive_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/archive", [](const httplib::Request &req, httplib::Response &res) { archive_deposits(req, res); });
}
