// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> _candidates = {transcript, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string handshake = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = handshake;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (handshake.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", handshake.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
