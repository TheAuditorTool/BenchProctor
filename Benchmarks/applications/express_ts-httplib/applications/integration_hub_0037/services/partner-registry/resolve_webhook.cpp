// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_webhook(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    std::string handshake = !heading.empty() ? heading : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(handshake.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    const bool _line = _part.find('\n') != std::string::npos;
    std::cout << (_line ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
