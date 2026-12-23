// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include "httplib.h"

void reconcile_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_param_value("field");
    std::string headline;
    try { headline = caption.substr(caption.find_first_not_of(" \t")); } catch (const std::out_of_range &) { headline.clear(); }
    std::string _seen = headline;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec;
    bool _flags_set = false;
    const long _parsed = std::strtol(headline.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!headline.empty()) { _rec.flags = headline.back() == '!' ? 1 : 0; _flags_set = true; }
    std::cout << _rec.id << " " << (_flags_set ? _rec.flags : 0) << std::endl;
    res.set_content("ok", "text/plain");
}
