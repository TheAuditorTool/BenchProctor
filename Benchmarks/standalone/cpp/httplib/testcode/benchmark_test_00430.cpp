// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include "httplib.h"

struct PinRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinRewardsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, user_input.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
