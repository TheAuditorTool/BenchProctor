// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_param_value("id");
    std::string::size_type _trim_end = note.size();
    while (_trim_end > 0 && (note[_trim_end - 1] == ' ' || note[_trim_end - 1] == '\t')) --_trim_end;
    std::string dossier = note.substr(0, _trim_end);
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::strcpy(_dst, dossier.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
