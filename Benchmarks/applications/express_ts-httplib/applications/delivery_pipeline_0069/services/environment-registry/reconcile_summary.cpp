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

void reconcile_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("Referer");
    std::string transcript = snippet.size() <= 256 && std::regex_match(snippet, std::regex("^(status|info|list|show)$")) ? snippet : std::string("status");
    std::string _cmd = std::string("ls -- ") + transcript;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
