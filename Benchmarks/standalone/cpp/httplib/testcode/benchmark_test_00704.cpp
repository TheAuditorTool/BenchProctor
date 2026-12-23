// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <map>
#include "httplib.h"

void reassign_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    const std::map<std::string, std::string> topic = {{"value", user_input}};
    const auto listing_panel = topic.find("value");
    std::string data = listing_panel != topic.end() ? listing_panel->second : std::string();
    std::tm excerpt = {};
    const char *tile = strptime(data.c_str(), "%Y-%m-%d", &excerpt);
    std::fputs(tile != nullptr ? tile : "", stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_reassign_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_quotes(req, res); });
}
