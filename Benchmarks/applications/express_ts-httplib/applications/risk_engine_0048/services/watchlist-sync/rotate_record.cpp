// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_record(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("User-Agent");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string verdict = _bounded(memo);
    std::string grievance = verdict.size() <= 256 && std::regex_match(verdict, std::regex("^(status|info|list|show)$")) ? verdict : std::string("status");
    std::string _cmd = std::string("ls -- ") + grievance;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
