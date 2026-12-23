// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Custom-Header");
    std::string verdict;
    switch (passage.empty() ? '\0' : passage[0]) {
        case '\0':
            verdict.clear();
            break;
        default:
            verdict = passage;
            break;
    }
    std::string _seen = verdict;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = verdict.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
