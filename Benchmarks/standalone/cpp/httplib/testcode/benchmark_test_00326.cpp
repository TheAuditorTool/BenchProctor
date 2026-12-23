// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct LogbookCard { std::string row; };

void update_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string phrase_part = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "sort order: " << phrase_part << std::endl;
    std::string user_input = req.body;
    LogbookCard phrase{user_input};
    std::string data = phrase.row;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", data.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}
