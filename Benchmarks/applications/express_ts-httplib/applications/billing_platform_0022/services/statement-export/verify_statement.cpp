// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void verify_statement(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Referer");
    std::string remittance = cpp_own(memo);
    std::string arrears = (remittance == "/bin/echo" || remittance == "/bin/cat") ? remittance : std::string("/bin/echo");
    std::string _script = arrears + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
