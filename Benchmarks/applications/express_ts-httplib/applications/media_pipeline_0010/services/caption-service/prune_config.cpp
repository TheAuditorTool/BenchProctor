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

void prune_config(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.body;
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string montage = phrase.size() <= 256 && std::regex_match(phrase, _re) ? phrase : std::string("default");
    std::string _script = std::string("getent hosts -- ") + montage + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
