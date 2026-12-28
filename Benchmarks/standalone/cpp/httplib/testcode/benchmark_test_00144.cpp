// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct TrackCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackCampaignsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::map<std::string, std::string> column = {{"value", user_input}};
    const std::map<std::string, std::string> excerpt_slip = {{"value", ""}, {"mode", "plain"}};
    column.insert(excerpt_slip.begin(), excerpt_slip.end());
    std::string data = column["value"];
    const char *_sep = std::strstr(data.c_str(), "://");
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
