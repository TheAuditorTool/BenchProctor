// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include <algorithm>
#include "httplib.h"

void reserve_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    static const std::regex item("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string sheet_stack = data.size() <= 256 && std::regex_match(data, item) ? data : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << sheet_stack << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
