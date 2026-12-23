// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_header(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("Authorization");
    std::string summary = note;
    summary.erase(std::remove(summary.begin(), summary.end(), '\0'), summary.end());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string heading = summary.size() <= 256 && std::regex_match(summary, _re) ? summary : std::string("default");
    std::string _cmd = std::string("ls -- ") + heading;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
