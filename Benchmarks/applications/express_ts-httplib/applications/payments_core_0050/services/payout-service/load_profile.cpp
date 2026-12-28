// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void load_profile(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_param_value("field");
    std::string ledger;
    if (!wording.empty()) ledger = wording;
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const int _need = std::snprintf(nullptr, 0, "user=%s", ledger.c_str());
    if (_need < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(_need) + 1);
    std::sprintf(_dst.data(), "user=%s", ledger.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
