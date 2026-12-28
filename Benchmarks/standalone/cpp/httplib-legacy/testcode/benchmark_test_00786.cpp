// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct NotifyPayoutsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyPayoutsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string entry;
    for (char _c : data) {
        if (_c == '&') entry += "&amp;";
        else if (_c == '<') entry += "&lt;";
        else if (_c == '>') entry += "&gt;";
        else entry.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + entry + "\">" + entry + "</div>", "text/html");
}
