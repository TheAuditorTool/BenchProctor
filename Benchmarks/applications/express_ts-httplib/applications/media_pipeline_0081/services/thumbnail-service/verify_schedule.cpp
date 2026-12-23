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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void verify_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.matches[1].str();
    std::string rendition = cpp_own(preface);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string montage = rendition.size() <= 256 && std::regex_match(rendition, _re) ? rendition : std::string("default");
    std::string _script = std::string("getent hosts -- ") + montage + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
