// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_header_value("User-Agent");
    std::string handshake;
    handshake.reserve(synopsis.size());
    for (char _c : synopsis) { if (_c == '\0') break; handshake.push_back(_c); }
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(handshake.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::cout.write(_part.data(), static_cast<std::streamsize>(_part.size()));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
