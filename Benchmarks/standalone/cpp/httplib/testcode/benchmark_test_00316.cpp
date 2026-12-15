// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <map>
#include "httplib.h"

void extend_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
