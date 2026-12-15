// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <functional>
#include "httplib.h"

void settle_guests(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
