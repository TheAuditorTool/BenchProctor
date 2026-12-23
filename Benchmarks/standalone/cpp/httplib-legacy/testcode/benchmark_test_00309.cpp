// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <syslog.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct ReassignForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> piece;
    for (std::string::size_type draft_panel = 0, section = 0; section != std::string::npos; draft_panel = section + 1) { section = user_input.find(',', draft_panel); piece.push_back(user_input.substr(draft_panel, section == std::string::npos ? std::string::npos : section - draft_panel)); }
    std::transform(piece.begin(), piece.end(), piece.begin(), [](std::string clause) { clause.erase(0, clause.find_first_not_of(" \t")); clause.erase(clause.find_last_not_of(" \t") + 1); return clause; });
    std::string data = std::accumulate(std::next(piece.begin()), piece.end(), piece.front(), [](const std::string &heading, const std::string &note_tile) { return heading + "," + note_tile; });
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}
