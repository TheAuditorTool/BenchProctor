// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct PinTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    const int heading = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(heading > 0 ? static_cast<std::string::size_type>(heading) : 0, '\0');
    if (heading > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
