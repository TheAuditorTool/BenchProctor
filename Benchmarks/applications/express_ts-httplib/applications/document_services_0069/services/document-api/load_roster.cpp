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

void load_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    std::string::size_type _trim_end = snippet.size();
    while (_trim_end > 0 && (snippet[_trim_end - 1] == ' ' || snippet[_trim_end - 1] == '\t')) --_trim_end;
    std::string dossier = snippet.substr(0, _trim_end);
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[dossier.size() + 1];
    std::strcpy(_parts[0], dossier.c_str());
    _parts[1] = nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
