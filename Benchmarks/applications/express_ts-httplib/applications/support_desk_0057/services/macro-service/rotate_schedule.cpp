// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("User-Agent");
    std::string grievance;
    try { grievance = note.substr(note.find_first_not_of(" \t")); } catch (const std::out_of_range &) { grievance.clear(); }
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < grievance.size(); ++_k) _dst[_k] = grievance[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
