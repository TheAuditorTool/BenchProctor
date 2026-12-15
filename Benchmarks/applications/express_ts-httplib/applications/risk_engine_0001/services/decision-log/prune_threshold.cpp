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

void prune_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Forwarded-Host");
    std::string grievance = heading;
    grievance.erase(grievance.begin(), std::find_if(grievance.begin(), grievance.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string verdict = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    std::string _cmd = std::string("ls -- ") + verdict;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
