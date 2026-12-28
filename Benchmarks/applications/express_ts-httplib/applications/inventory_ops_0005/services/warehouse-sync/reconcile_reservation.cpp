// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void reconcile_reservation(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Custom-Header");
    std::string restock;
    restock.reserve(remark.size());
    for (char _c : remark) { if (_c == '\0') break; restock.push_back(_c); }
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(restock.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, restock.c_str(), restock.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
    res.set_content("ok", "text/plain");
}
