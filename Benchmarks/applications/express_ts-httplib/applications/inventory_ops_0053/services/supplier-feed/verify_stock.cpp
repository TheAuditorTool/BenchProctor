// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void verify_stock(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    std::string backorder = cpp_own(preface);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string restock = backorder.size() <= 256 && std::regex_match(backorder, _re) ? backorder : std::string("default");
    std::string _cmd = std::string("grep -- ") + restock + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
