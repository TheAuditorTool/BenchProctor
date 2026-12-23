// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct CancelCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelCoursesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string item;
    for (char _c : data) {
        if (_c == '&') item += "&amp;";
        else if (_c == '<') item += "&lt;";
        else if (_c == '>') item += "&gt;";
        else item.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + item + "\">" + item + "</div>", "text/html");
}
