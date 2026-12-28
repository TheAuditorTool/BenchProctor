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

void export_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("User-Agent");
    std::string persona;
    persona.reserve(excerpt.size());
    for (char _c : excerpt) { if (_c == '\0') break; persona.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string transcript = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    std::string _script = std::string("getent hosts -- ") + transcript + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
