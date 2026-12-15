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

void normalize_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    const std::vector<std::string> _candidates = {preface, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string byline = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = byline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = byline.size();
    int _mode;
    bool _mode_set = false;
    if (_n > 64) { _mode = 2; _mode_set = true; }
    else if (_n > 0) { _mode = 1; _mode_set = true; }
    if (_mode_set) std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
