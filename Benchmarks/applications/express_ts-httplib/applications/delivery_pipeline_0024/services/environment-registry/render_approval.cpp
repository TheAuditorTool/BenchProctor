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

void render_approval(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("Accept");
    std::string heading;
    if (!passage.empty()) heading = passage;
    std::string excerpt = heading.size() <= 256 && std::regex_match(heading, std::regex("^(status|info|list|show)$")) ? heading : std::string("status");
    std::string _cmd = std::string("grep -- ") + excerpt + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
