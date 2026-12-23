// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.form.get_file("upload").filename;
    std::string heading = !passage.empty() ? passage : std::string();
    std::string excerpt = heading.size() <= 256 && std::regex_match(heading, std::regex("^(config|data|index|schema)$")) ? heading : std::string("config");
    std::string _path = std::string("/var/app/data/") + excerpt;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}
