// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void reconcile_config(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", paragraph}};
    const auto _found_value = _lookup.find("value");
    std::string backorder = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    if (backorder.size() < 32 - 5) std::sprintf(_dst, "user=%s", backorder.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
