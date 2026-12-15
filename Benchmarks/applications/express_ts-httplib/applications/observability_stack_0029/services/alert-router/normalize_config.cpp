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

void normalize_config(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("Cookie");
    std::string gauge = !tagline.empty() ? tagline : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string cohort = gauge.size() <= 256 && std::regex_match(gauge, _re) ? gauge : std::string("default");
    std::string _cmd = std::string("ls -- ") + cohort;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
