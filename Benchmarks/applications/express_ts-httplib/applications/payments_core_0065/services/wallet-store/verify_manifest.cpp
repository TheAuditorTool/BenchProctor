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

void verify_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("field");
    std::string remittance = cpp_own(paragraph);
    std::string _path = std::string("/var/app/data/") + remittance;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}
