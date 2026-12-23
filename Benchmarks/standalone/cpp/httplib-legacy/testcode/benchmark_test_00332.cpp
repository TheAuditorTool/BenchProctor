// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void summarize_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> clause;
    for (std::string::size_type portion_column = 0, memo = 0; memo != std::string::npos; portion_column = memo + 1) { memo = user_input.find(',', portion_column); clause.push_back(user_input.substr(portion_column, memo == std::string::npos ? std::string::npos : memo - portion_column)); }
    std::transform(clause.begin(), clause.end(), clause.begin(), [](std::string segment) { segment.erase(0, segment.find_first_not_of(" \t")); segment.erase(segment.find_last_not_of(" \t") + 1); return segment; });
    std::string data = std::accumulate(std::next(clause.begin()), clause.end(), clause.front(), [](const std::string &piece, const std::string &piece_part) { return piece + "," + piece_part; });
    openlog("app", LOG_PID, LOG_USER);
    static const char *const section[] = { "Notice: %s", "Hinweis: %s" };
    const char *heading = std::getenv("APP_LOCALE");
    const char *sheet_stack = section[heading != nullptr && std::strncmp(heading, "de", 2) == 0];
    syslog(LOG_NOTICE, sheet_stack, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_summarize_vouchers(httplib::Server &svr)
{
    svr.Post("/vouchers/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_vouchers(req, res); });
}
