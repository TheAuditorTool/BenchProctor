// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <regex>
#include <algorithm>
#include "httplib.h"

void prioritize_fleets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string subject = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << subject << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}

void register_prioritize_fleets(httplib::Server &svr)
{
    svr.Post("/fleets/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_fleets(req, res); });
}
