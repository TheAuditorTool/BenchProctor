// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void tally_fulfillments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = cpp_own(user_input);
    std::string slot;
    for (char _c : data) {
        if (_c == '&') slot += "&amp;";
        else if (_c == '<') slot += "&lt;";
        else if (_c == '>') slot += "&gt;";
        else slot.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + slot + "\">" + slot + "</div>", "text/html");
}
