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

void build_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.body;
    std::string byline = synopsis;
    byline.erase(byline.begin(), std::find_if(byline.begin(), byline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _joined = std::string("/var/app/data/") + byline;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = _resolved;
    std::rename("/var/app/staging/upload.part", addendum.c_str());
    res.set_content("ok", "text/plain");
}
