// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void fetch_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("field");
    Payload _pd{excerpt};
    std::string handshake = _pd.value;
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::size_t _cap = std::strtoul(handshake.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    std::vector<char> _buf(16);
    std::strcpy(_buf.data(), "record");
    try { _buf.resize(_cap); } catch (const std::bad_alloc &) { return; }
    std::cout << _buf.data() << " " << _cap << std::endl;
    res.set_content("ok", "text/plain");
}
