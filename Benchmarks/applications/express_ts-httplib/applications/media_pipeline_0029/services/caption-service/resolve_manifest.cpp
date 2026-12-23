// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("id");
    std::string montage;
    try { montage = phrase.substr(phrase.find_first_not_of(" \t")); } catch (const std::out_of_range &) { montage.clear(); }
    std::string _seen = montage;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[montage.size() + 1];
    std::strcpy(_parts[0], montage.c_str());
    _parts[1] = _parts[0];
    std::cout << _parts[0] << std::endl;
    delete[] _parts[0];
    res.set_content("ok", "text/plain");
}
