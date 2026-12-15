// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_header(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.body;
    std::ostringstream _builder;
    _builder << blurb;
    std::string restock = _builder.str();
    std::string backorder = restock.size() <= 256 && std::regex_match(restock, std::regex("^(config|data|index|schema)$")) ? restock : std::string("config");
    std::string _path = std::string("/var/app/data/") + backorder;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
