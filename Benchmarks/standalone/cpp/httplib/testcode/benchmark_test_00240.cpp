// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void resume_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = cpp_own(user_input);
    std::string sentence;
    for (char _c : data) {
        if (_c == '&') sentence += "&amp;";
        else if (_c == '<') sentence += "&lt;";
        else if (_c == '>') sentence += "&gt;";
        else sentence.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + sentence + "\">" + sentence + "</div>", "text/html");
}

void register_resume_segments(httplib::Server &svr)
{
    svr.Post("/segments/resume", [](const httplib::Request &req, httplib::Response &res) { resume_segments(req, res); });
}
