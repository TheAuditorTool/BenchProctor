// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void track_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> portion = {user_input, std::string()};
    const auto paragraph_piece = std::find_if(portion.begin(), portion.end(), [](const std::string &section) { return !section.empty(); });
    std::string data = paragraph_piece != portion.end() ? *paragraph_piece : std::string();
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_track_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/track", [](const httplib::Request &req, httplib::Response &res) { track_workorders(req, res); });
}
