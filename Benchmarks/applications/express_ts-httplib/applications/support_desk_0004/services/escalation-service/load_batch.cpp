// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void load_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("User-Agent");
    std::string grievance = cpp_own(passage);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (grievance.size() > 256 || !std::regex_match(grievance, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string inquiry = grievance;
    std::string _cmd = std::string("grep -- ") + inquiry + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
