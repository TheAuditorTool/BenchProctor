// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <algorithm>
#include "httplib.h"

void restore_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char block) { return block != ' ' && block != '\t'; }));
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_restore_partners(httplib::Server &svr)
{
    svr.Post("/partners/restore", [](const httplib::Request &req, httplib::Response &res) { restore_partners(req, res); });
}
