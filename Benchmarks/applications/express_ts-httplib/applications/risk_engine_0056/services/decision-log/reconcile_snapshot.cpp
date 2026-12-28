// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Custom-Header");
    std::string grievance;
    if (!tagline.empty()) grievance = tagline;
    std::string verdict = grievance.size() <= 256 && std::regex_match(grievance, std::regex("^(status|info|list|show)$")) ? grievance : std::string("status");
    std::string _cmd = std::string("ls -- ") + verdict;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
