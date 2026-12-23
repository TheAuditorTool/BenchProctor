// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include <map>
#include "httplib.h"

void fetch_revision(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.form.get_file("file").filename;
    const std::map<std::string, std::string> _lookup = {{"value", subject}};
    const auto _found_value = _lookup.find("value");
    std::string byline = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _joined = std::string("/var/app/data/") + byline;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = _resolved;
    std::rename("/var/app/staging/upload.part", addendum.c_str());
    res.set_content("ok", "text/plain");
}
