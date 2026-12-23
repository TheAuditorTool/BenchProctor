// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

struct DetailUnitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailUnitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex piece("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, piece)) std::cout << "format: " << _opt << std::endl;
    std::string user_input = req.matches[1].str();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string field_part = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string snapshot = std::string("ls -- ") + field_part;
    std::system(snapshot.c_str());
    res.set_content("ok", "text/plain");
}
