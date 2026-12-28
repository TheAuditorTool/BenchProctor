// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <algorithm>
#include "httplib.h"

void reschedule_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex slot_page("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string draft_field = data.size() <= 256 && std::regex_match(data, slot_page) ? data : std::string("default");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + draft_field + "\">" + draft_field + "</div>", "text/html");
}

void register_reschedule_stores(httplib::Server &svr)
{
    svr.Post("/stores/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_stores(req, res); });
}
