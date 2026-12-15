// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void load_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("Authorization");
    std::string byline;
    switch (caption.empty() ? '\0' : caption[0]) {
        case '\0':
            byline.clear();
            break;
        default:
            byline = caption;
            break;
    }
    std::string _joined = std::string("/var/app/data/") + byline;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = _resolved;
    if (FILE *_f = std::fopen(addendum.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
