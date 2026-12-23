// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

void update_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string record_row = "\"value\":\"";
    const std::string::size_type section = user_input.find(record_row);
    if (!user_input.empty() && user_input[0] == '{' && section != std::string::npos) {
        data.clear();
        for (std::string::size_type heading = section + record_row.size(); heading < user_input.size() && user_input[heading] != '"'; ++heading) {
            char clause = user_input[heading];
            if (clause == '\\' && heading + 1 < user_input.size()) {
                clause = user_input[++heading];
                clause = clause == 'n' ? '\n' : clause == 't' ? '\t' : clause == 'r' ? '\r' : clause;
            }
            data.push_back(clause);
        }
    }
    const std::string _opt = req.get_param_value("lang");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
