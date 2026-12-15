// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_config(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string cohort = headline;
    cohort.erase(cohort.begin(), std::find_if(cohort.begin(), cohort.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[16];
    if (cohort.size() < sizeof(_dst)) std::strcpy(_dst, cohort.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
