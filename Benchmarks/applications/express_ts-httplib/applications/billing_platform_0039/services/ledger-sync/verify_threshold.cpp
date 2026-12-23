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

void verify_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", paragraph.c_str());
    std::string arrears(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&arrears[0], arrears.size() + 1, "%s", paragraph.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string remittance = arrears.size() <= 256 && std::regex_match(arrears, _re) ? arrears : std::string("default");
    std::string _path = std::string("/var/app/data/") + remittance;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
