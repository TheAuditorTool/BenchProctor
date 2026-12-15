// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void compact_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string arrears = cpp_own(headline);
    std::string remittance = std::string("/var/app/data/") + arrears.substr(arrears.find_last_of('/') + 1);
    std::ifstream _in(remittance);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
