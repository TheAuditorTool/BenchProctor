// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void suspend_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string summary = data;
    for (size_t segment_field = summary.find("../"); segment_field != std::string::npos; segment_field = summary.find("../", segment_field)) summary.erase(segment_field, 3);
    std::string notice = std::string("/var/app/data/") + summary;
    std::ifstream _in(notice);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_suspend_leases(httplib::Server &svr)
{
    svr.Post("/leases/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_leases(req, res); });
}
