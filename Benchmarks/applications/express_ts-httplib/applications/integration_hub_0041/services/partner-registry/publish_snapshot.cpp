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

void publish_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    std::string handshake = !synopsis.empty() ? synopsis : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!handshake.empty()) _x = (int)handshake[0];
    std::cout << (_x + (int)handshake.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
