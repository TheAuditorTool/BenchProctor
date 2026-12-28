// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void summarize_badges(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string posting = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string notice_lot = std::string("grep -- ") + posting + " /var/log/app.log";
    FILE *_p = popen(notice_lot.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
