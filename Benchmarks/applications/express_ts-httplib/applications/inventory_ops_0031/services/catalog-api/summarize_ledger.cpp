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
#include <limits>
#include "httplib.h"

void summarize_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("field");
    std::string restock = !summary.empty() ? summary : std::string();
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec = { 0, 0 };
    const long _parsed = std::strtol(restock.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!restock.empty()) _rec.flags = restock.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
