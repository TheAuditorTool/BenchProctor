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

struct Payload { std::string value; };

void rotate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Custom-Header");
    Payload _pd{snippet};
    std::string backorder = _pd.value;
    std::string _seen = backorder;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(backorder.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, backorder.c_str(), backorder.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
