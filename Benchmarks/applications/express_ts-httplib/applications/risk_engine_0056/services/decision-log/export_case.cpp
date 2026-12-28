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

void export_case(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.form.get_field("multipart_field");
    std::ostringstream _builder;
    _builder << tagline;
    std::string grievance = _builder.str();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string verdict = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    std::string _path = std::string("/var/app/data/") + verdict;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
