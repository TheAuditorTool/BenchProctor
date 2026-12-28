// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_config(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.body;
    std::string summary;
    if (!note.empty()) summary = note;
    std::string _cmd = std::string("grep -- ") + summary + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
