// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = snippet.size();
    while (_trim_end > 0 && (snippet[_trim_end - 1] == ' ' || snippet[_trim_end - 1] == '\t')) --_trim_end;
    std::string dossier = snippet.substr(0, _trim_end);
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (std::sscanf(dossier.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
