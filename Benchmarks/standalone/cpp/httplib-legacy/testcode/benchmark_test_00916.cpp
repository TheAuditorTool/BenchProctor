// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include "httplib.h"

struct Payload { std::string value; };

void tally_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    Payload _pd{user_input};
    std::string data = _pd.value;
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
