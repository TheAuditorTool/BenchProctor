// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <stdexcept>
#include "httplib.h"

struct RankKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankKitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string row = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << row << std::endl;
    res.set_content("ok", "text/plain");
}
