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

void export_partner(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    std::string handshake = heading;
    handshake.erase(handshake.begin(), std::find_if(handshake.begin(), handshake.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_parts[2];
    _parts[0] = new char[handshake.size() + 1];
    std::strcpy(_parts[0], handshake.c_str());
    _parts[1] = _parts[0];
    _parts[0] = nullptr;
    std::cout << _parts[1] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}
