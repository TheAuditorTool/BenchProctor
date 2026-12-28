// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

static std::string rework_block(const std::string &segment) { std::string::size_type element_block = segment.find_first_not_of(" \t\r\n"); return element_block == std::string::npos ? segment : segment.substr(element_block); }
struct BatchExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = rework_block(user_input);
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string subject = std::string("/var/app/data/") + data;
    std::remove(subject.c_str());
    res.set_content("ok", "text/plain");
}
