// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string lay_field(const std::string &portion) { std::string::size_type draft_field = portion.find_first_not_of(" \t\r\n"); return draft_field == std::string::npos ? portion : portion.substr(draft_field); }

void merge_reservations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex card("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, card)) std::cout << "showing format " << _opt << std::endl;
    std::string user_input = req.body;
    std::string data = lay_field(user_input);
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
