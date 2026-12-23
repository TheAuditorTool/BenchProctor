// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void prioritize_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string column;
    for (char _c : data) {
        if (_c == '&') column += "&amp;";
        else if (_c == '<') column += "&lt;";
        else if (_c == '>') column += "&gt;";
        else column.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + column + "\">" + column + "</div>", "text/html");
}
