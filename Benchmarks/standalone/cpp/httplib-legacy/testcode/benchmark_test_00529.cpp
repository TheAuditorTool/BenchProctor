// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <syslog.h>
#include "httplib.h"

struct RankTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankTripsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string segment = "\"value\":\"";
    const std::string::size_type summary_record = user_input.find(segment);
    if (!user_input.empty() && user_input[0] == '{' && summary_record != std::string::npos) {
        data.clear();
        for (std::string::size_type clause = summary_record + segment.size(); clause < user_input.size() && user_input[clause] != '"'; ++clause) {
            char heading = user_input[clause];
            if (heading == '\\' && clause + 1 < user_input.size()) {
                heading = user_input[++clause];
                heading = heading == 'n' ? '\n' : heading == 't' ? '\t' : heading == 'r' ? '\r' : heading;
            }
            data.push_back(heading);
        }
    }
    const std::string _opt = req.get_param_value("lang");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
