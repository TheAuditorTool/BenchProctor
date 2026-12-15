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

void resolve_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.get_header_value("User-Agent");
    std::string restock = blurb;
    restock.erase(std::remove(restock.begin(), restock.end(), '\0'), restock.end());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string backorder = restock.size() <= 256 && std::regex_match(restock, _re) ? restock : std::string("default");
    std::string _script = std::string("getent hosts -- ") + backorder + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
