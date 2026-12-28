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

void annotate_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Tag", "", 0);
    std::string persona = !passage.empty() ? passage : std::string();
    std::string footnote = persona.size() <= 256 && std::regex_match(persona, std::regex("^(status|info|list|show)$")) ? persona : std::string("status");
    std::string _cmd = std::string("grep -- ") + footnote + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
