// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("id");
    std::string arrears;
    arrears.reserve(memo.size());
    for (char _c : memo) { if (_c == '\0') break; arrears.push_back(_c); }
    std::string _seen = arrears;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = new char[arrears.size() + 1];
    std::strcpy(_p, arrears.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
