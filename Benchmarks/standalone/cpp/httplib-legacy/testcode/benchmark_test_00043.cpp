// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void reschedule_grants(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex topic("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, topic) ? _opt : std::string("default");
    std::cout << "showing view " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("Accept");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string subject_tile = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string entry = std::string("grep -- ") + subject_tile + " /var/log/app.log";
    FILE *_p = popen(entry.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
