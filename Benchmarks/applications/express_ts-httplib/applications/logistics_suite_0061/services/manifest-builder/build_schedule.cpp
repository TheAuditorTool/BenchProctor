// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include "httplib.h"

void build_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("field");
    std::string parcel;
    switch (subject.empty() ? '\0' : subject[0]) {
        case '\0':
            parcel.clear();
            break;
        default:
            parcel = subject;
            break;
    }
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    struct { int id; int flags; } _rec = { 0, 0 };
    const long _parsed = std::strtol(parcel.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!parcel.empty()) _rec.flags = parcel.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
    res.set_content("ok", "text/plain");
}
