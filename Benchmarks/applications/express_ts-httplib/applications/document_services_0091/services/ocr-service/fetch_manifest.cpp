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

void fetch_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("Authorization");
    std::map<std::string, std::string> _options = {{"value", tagline}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string addendum = _options["value"];
    std::string _path = std::string("/var/app/data/") + addendum;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
