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

void validate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("Accept");
    std::string dunning = citation;
    dunning.erase(dunning.begin(), std::find_if(dunning.begin(), dunning.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string remittance = dunning.size() <= 256 && std::regex_match(dunning, _re) ? dunning : std::string("default");
    std::string _script = std::string("getent hosts -- ") + remittance + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
