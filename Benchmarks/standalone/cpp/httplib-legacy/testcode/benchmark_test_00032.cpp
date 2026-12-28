// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void create_guests(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string page;
    for (char _c : user_input) {
        if (_c == '&') page += "&amp;";
        else if (_c == '<') page += "&lt;";
        else if (_c == '>') page += "&gt;";
        else if (_c == '"') page += "&quot;";
        else if (_c == '\'') page += "&#39;";
        else page.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + page + "\">" + page + "</div>", "text/html");
}
