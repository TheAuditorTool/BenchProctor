// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_header(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_param_value("field");
    std::string caption = transcript.size() <= 256 && std::regex_match(transcript, std::regex("^(status|info|list|show)$")) ? transcript : std::string("status");
    std::string _script = std::string("getent hosts -- ") + caption + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
