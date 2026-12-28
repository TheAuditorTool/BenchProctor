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

void load_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    Payload _pd{heading};
    std::string grievance = _pd.value;
    std::string _seen = grievance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(grievance.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, grievance.c_str(), grievance.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
