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

void resolve_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_param_value("field");
    std::string summary = !footnote.empty() ? footnote : std::string();
    std::string excerpt = summary.size() <= 256 && std::regex_match(summary, std::regex("^(status|info|list|show)$")) ? summary : std::string("status");
    std::string _script = std::string("getent hosts -- ") + excerpt + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
