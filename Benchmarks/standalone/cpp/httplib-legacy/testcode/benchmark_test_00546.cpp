// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

struct ListPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListPricesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    static const std::regex part("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, part) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type remark_extent = 0; remark_extent < user_input.size(); ++remark_extent) {
        if (user_input[remark_extent] == '%' && remark_extent + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(remark_extent + 1, 2).c_str(), nullptr, 16));
            remark_extent += 2;
        } else { data.push_back(user_input[remark_extent]); }
    }
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
