// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    std::string remittance = phrase;
    remittance.erase(remittance.begin(), std::find_if(remittance.begin(), remittance.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = remittance.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
