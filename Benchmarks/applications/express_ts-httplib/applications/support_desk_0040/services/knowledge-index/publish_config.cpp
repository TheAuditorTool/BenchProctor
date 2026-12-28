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

void publish_config(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.form.get_field("multipart_field");
    std::string grievance;
    if (!wording.empty()) grievance = wording;
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, std::regex("^(config|data|index|schema)$")) ? grievance : std::string("config");
    std::string _path = std::string("/var/app/data/") + inquiry;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
