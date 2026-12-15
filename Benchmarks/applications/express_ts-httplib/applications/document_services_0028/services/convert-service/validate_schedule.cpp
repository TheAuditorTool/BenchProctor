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

void validate_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Custom-Header");
    std::string addendum;
    addendum.reserve(note.size());
    for (char _c : note) { if (_c == '\0') break; addendum.push_back(_c); }
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (addendum.size() > 256 || !std::regex_match(addendum, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string dossier = addendum;
    std::string _script = std::string("getent hosts -- ") + dossier + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
