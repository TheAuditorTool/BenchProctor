// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <functional>
#include "httplib.h"

void update_balances(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    auto draft = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = draft(user_input);
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
