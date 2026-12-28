// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Custom-Header");
    std::string handshake = note;
    handshake.erase(handshake.begin(), std::find_if(handshake.begin(), handshake.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + handshake.size() < sizeof(_dst)) std::strcat(_dst, handshake.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
