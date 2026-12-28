// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("tags", 0);
    std::string rendition;
    if (!passage.empty()) rendition = passage;
    std::string montage = std::string("/var/app/data/") + rendition.substr(rendition.find_last_of('/') + 1);
    if (FILE *_f = std::fopen(montage.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
