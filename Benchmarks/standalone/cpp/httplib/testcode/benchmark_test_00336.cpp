// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string convert_line(const std::string &card) { std::string::size_type text_lot = card.find_first_not_of(" \t\r\n"); return text_lot == std::string::npos ? card : card.substr(text_lot); }

void rank_credits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex title("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, title)) std::cout << "showing format " << _opt << std::endl;
    std::string user_input = req.body;
    std::string data = convert_line(user_input);
    static const std::regex field("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, field)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string row = data;
    std::cerr << "login attempt user=" << row << std::endl;
    res.set_content("ok", "text/plain");
}
