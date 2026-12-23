// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void estimate_appointments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = cpp_own(user_input);
    std::string passage;
    for (char _c : data) {
        if (_c == '&') passage += "&amp;";
        else if (_c == '<') passage += "&lt;";
        else if (_c == '>') passage += "&gt;";
        else if (_c == '"') passage += "&quot;";
        else if (_c == '\'') passage += "&#39;";
        else passage.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + passage + "\">" + passage + "</div>", "text/html");
}

void register_estimate_appointments(httplib::Server &svr)
{
    svr.Post("/appointments/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_appointments(req, res); });
}
