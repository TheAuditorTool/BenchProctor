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

void validate_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", headline}};
    const auto _found_value = _lookup.find("value");
    std::string disbursement = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    std::strncat(_dst, disbursement.c_str(), sizeof(_dst) - std::strlen(_dst) - 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
