// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string recast_slip(const std::string &block) { std::string::size_type portion_line = block.find_first_not_of(" \t\r\n"); return portion_line == std::string::npos ? block : block.substr(portion_line); }
struct ListBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = recast_slip(user_input);
    const std::string _opt = req.get_param_value("format");
    static const std::regex clause("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string caption = _opt.size() <= 256 && std::regex_match(_opt, clause) ? _opt : std::string("default");
    std::cout << "format=" << caption << '\n';
    static const std::regex segment("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string memo_entry = data.size() <= 256 && std::regex_match(data, segment) ? data : std::string("default");
    std::string excerpt = std::string("/var/app/data/") + memo_entry;
    res.set_file_content(excerpt);
}
