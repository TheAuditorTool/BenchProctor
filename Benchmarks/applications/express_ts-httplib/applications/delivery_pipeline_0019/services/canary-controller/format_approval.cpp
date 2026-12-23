// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_approval(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("field");
    std::string subject;
    try { subject = memo.substr(memo.find_first_not_of(" \t")); } catch (const std::out_of_range &) { subject.clear(); }
    std::string _seen = subject;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[subject.size() + 1];
    std::strcpy(_p, subject.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
