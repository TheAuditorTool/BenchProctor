// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_param_value("id");
    const std::vector<std::string> _candidates = {paragraph, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string remittance = _kept != _candidates.end() ? *_kept : std::string();
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!remittance.empty()) { _x = (int)remittance[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)remittance.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
