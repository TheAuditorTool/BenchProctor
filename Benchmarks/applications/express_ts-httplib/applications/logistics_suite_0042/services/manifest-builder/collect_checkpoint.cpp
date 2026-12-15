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

void collect_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.matches[1].str();
    std::string consignment = !blurb.empty() ? blurb : std::string();
    std::string _path = std::string("/var/app/data/") + consignment;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
