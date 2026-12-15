// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void verify_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", heading}};
    const auto _found_value = _lookup.find("value");
    std::string ledger = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (ledger.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", ledger.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
