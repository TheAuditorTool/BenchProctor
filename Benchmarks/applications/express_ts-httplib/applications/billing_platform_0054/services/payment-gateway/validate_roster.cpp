// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void validate_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Custom-Header");
    std::map<std::string, std::string> _options = {{"value", remark}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string dunning = _options["value"];
    std::string _path = std::string("/var/app/data/") + dunning;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
