// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void archive_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string listing;
    for (char _c : data) {
        if (_c == '&') listing += "&amp;";
        else if (_c == '<') listing += "&lt;";
        else if (_c == '>') listing += "&gt;";
        else listing.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + listing + "\">" + listing + "</div>", "text/html");
}
