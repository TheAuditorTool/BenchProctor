// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string handshake;
    switch (headline.empty() ? '\0' : headline[0]) {
        case '\0':
            handshake.clear();
            break;
        default:
            handshake = headline;
            break;
    }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (handshake.size() < sizeof(_name) && std::sscanf(handshake.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
