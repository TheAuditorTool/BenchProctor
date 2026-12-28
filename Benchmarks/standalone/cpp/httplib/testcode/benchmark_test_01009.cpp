// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

void resume_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("lang");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_resume_fleets(httplib::Server &svr)
{
    svr.Post("/fleets/resume", [](const httplib::Request &req, httplib::Response &res) { resume_fleets(req, res); });
}
