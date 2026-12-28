// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <stdexcept>
#include "httplib.h"

void split_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_split_events(httplib::Server &svr)
{
    svr.Post("/events/split", [](const httplib::Request &req, httplib::Response &res) { split_events(req, res); });
}
