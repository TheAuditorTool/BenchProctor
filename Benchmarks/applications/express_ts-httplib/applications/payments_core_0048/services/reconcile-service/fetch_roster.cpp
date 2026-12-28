// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Custom-Header");
    std::string disbursement;
    switch (tagline.empty() ? '\0' : tagline[0]) {
        case '\0':
            disbursement.clear();
            break;
        default:
            disbursement = tagline;
            break;
    }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _name(disbursement.size() + 1);
    if (std::sscanf(disbursement.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}
