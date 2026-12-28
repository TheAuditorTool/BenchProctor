// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    const std::vector<std::string> _candidates = {phrase, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string rendition = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!rendition.empty()) { _x = (int)rendition[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)rendition.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
