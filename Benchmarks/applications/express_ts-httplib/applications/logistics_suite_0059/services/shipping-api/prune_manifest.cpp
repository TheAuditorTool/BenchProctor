// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    std::string consignment;
    try { consignment = phrase.substr(phrase.find_first_not_of(" \t")); } catch (const std::out_of_range &) { consignment.clear(); }
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[consignment.size() + 1];
    std::strcpy(_dst, consignment.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
