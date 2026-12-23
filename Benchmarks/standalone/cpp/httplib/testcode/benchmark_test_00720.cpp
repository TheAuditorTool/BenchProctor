// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <algorithm>
#include "httplib.h"

void restore_proposals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string heading = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << heading << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex notice_stack("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, notice_stack)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = data;
    std::string block = std::string("ls -- ") + excerpt;
    std::system(block.c_str());
    res.set_content("ok", "text/plain");
}
