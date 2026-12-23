// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void rotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::ostringstream _builder;
    _builder << headline;
    std::string inquiry = _builder.str();
    std::string _joined = std::string("/var/app/data/") + inquiry;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string grievance = _resolved;
    if (FILE *_f = std::fopen(grievance.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
