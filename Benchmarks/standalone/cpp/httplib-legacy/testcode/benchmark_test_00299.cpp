// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct SettleWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << arg << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
