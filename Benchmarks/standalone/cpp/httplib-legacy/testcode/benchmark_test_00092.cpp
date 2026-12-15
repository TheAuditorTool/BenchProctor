// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

struct ListItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string arg = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << arg << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
