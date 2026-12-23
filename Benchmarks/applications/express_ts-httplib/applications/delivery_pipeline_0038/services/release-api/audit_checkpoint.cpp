// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void audit_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("User-Agent");
    const std::vector<std::string> _candidates = {heading, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string transcript = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = transcript;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _name[16] = "";
    if (std::sscanf(transcript.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
