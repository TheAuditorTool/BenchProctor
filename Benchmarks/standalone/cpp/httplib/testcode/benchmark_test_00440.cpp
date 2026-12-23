// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string recast_field(const std::string &notice) { std::string::size_type memo_card = notice.find_first_not_of(" \t\r\n"); return memo_card == std::string::npos ? notice : notice.substr(memo_card); }

void summarize_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = recast_field(user_input);
    const std::string _opt = req.get_param_value("format");
    static const std::regex excerpt("^[a-zA-Z0-9 _.#~\\-]+$");
    const std::string segment = _opt.size() <= 256 && std::regex_match(_opt, excerpt) ? _opt : std::string("default");
    std::cout << "format=" << segment << '\n';
    std::string block = std::string("/var/app/data/") + data;
    res.set_file_content(block);
}
