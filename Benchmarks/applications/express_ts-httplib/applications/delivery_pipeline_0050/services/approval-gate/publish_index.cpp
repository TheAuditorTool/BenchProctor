// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include "httplib.h"

void publish_index(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string blurb;
    if (!headline.empty()) blurb = headline;
    std::string _seen = blurb;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::unique_ptr<char[]> _p(new char[blurb.size() + 1]);
    std::strcpy(_p.get(), blurb.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
