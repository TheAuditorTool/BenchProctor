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

void format_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.body;
    std::string consignment = std::string("/var/app/data/") + phrase.substr(phrase.find_last_of('/') + 1);
    std::rename("/var/app/staging/upload.part", consignment.c_str());
    res.set_content("ok", "text/plain");
}
