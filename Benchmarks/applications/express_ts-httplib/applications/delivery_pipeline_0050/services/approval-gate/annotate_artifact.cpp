// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void annotate_artifact(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", headline}};
    const auto _found_value = _lookup.find("value");
    std::string blurb = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = blurb;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[blurb.size() + 1];
    std::strcpy(_p, blurb.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
