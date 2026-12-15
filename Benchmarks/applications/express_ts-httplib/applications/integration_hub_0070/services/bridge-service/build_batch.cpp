// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("X-Custom-Header");
    std::string handshake = headline;
    handshake.erase(handshake.begin(), std::find_if(handshake.begin(), handshake.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(handshake.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
