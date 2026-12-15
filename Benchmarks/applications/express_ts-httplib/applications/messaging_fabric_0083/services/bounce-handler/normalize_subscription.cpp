// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_subscription(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("tags", 0);
    std::string bulletin = !notice.empty() ? notice : std::string();
    std::string _cmd = std::string("grep -- ") + bulletin + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
