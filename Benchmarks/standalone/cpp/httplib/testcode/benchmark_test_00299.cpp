// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void confirm_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = cpp_own(user_input);
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << arg << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}

void register_confirm_reviews(httplib::Server &svr)
{
    svr.Post("/reviews/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_reviews(req, res); });
}
