// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("Authorization");
    std::string heading;
    heading.reserve(note.size());
    for (char _c : note) { if (_c == '\0') break; heading.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string memo = heading.size() <= 256 && std::regex_match(heading, _re) ? heading : std::string("default");
    std::string _cmd = std::string("ls -- ") + memo;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
