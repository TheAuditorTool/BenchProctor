// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

void merge_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << arg << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
