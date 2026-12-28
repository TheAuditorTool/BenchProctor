// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("field");
    std::string disbursement;
    try { disbursement = headline.substr(headline.find_first_not_of(" \t")); } catch (const std::out_of_range &) { disbursement.clear(); }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    if (!disbursement.empty()) _x = (int)disbursement[0];
    std::cout << (_x + (int)disbursement.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
