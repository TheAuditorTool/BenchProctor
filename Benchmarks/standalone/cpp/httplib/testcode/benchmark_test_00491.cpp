// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

struct BatchProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchProgramsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("lang");
    static const std::regex card("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, card) ? _opt : std::string("default");
    std::cout << "locale=" << _opt_kept << '\n';
    std::string quote_strip = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << quote_strip << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
