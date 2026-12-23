// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.matches[1].str();
    std::string handshake = !blurb.empty() ? blurb : std::string();
    std::string _cmd = std::string("grep -- ") + handshake + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
