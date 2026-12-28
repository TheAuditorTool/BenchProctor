// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <map>
#include "httplib.h"

void submit_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_submit_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/submit", [](const httplib::Request &req, httplib::Response &res) { submit_registrations(req, res); });
}
