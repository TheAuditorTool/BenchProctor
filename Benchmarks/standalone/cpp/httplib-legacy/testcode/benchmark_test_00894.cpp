// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void split_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::vector<std::string> segment;
    for (std::string::size_type fragment_strip = 0, memo = 0; memo != std::string::npos; fragment_strip = memo + 1) { memo = user_input.find(',', fragment_strip); segment.push_back(user_input.substr(fragment_strip, memo == std::string::npos ? std::string::npos : memo - fragment_strip)); }
    std::transform(segment.begin(), segment.end(), segment.begin(), [](std::string heading) { heading.erase(0, heading.find_first_not_of(" \t")); heading.erase(heading.find_last_not_of(" \t") + 1); return heading; });
    std::string data = std::accumulate(std::next(segment.begin()), segment.end(), segment.front(), [](const std::string &portion_slip, const std::string &piece) { return portion_slip + "," + piece; });
    const std::string _opt = req.get_param_value("view");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
