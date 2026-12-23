// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <stdexcept>
#include "httplib.h"

struct SummarizeCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string cell = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << cell << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
