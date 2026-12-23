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

void reserve_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::vector<std::string> section;
    for (std::string::size_type excerpt_sheet = 0, heading = 0; heading != std::string::npos; excerpt_sheet = heading + 1) { heading = user_input.find(',', excerpt_sheet); section.push_back(user_input.substr(excerpt_sheet, heading == std::string::npos ? std::string::npos : heading - excerpt_sheet)); }
    std::transform(section.begin(), section.end(), section.begin(), [](std::string clause) { clause.erase(0, clause.find_first_not_of(" \t")); clause.erase(clause.find_last_not_of(" \t") + 1); return clause; });
    std::string data = std::accumulate(std::next(section.begin()), section.end(), section.front(), [](const std::string &piece, const std::string &extent_group) { return piece + "," + extent_group; });
    const std::string _opt = req.get_param_value("view");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    openlog("app", LOG_PID, LOG_USER);
    std::string segment;
    segment.reserve(data.size() * 2);
    for (const char memo : data) { if (memo == '%') segment += '%'; segment += memo; }
    syslog(LOG_NOTICE, segment.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
