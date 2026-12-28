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

void load_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("id");
    std::string persona;
    for (std::string::size_type _i = 0; _i < excerpt.size(); ++_i) {
        if (excerpt[_i] == '%' && _i + 2 < excerpt.size()) {
            persona.push_back((char)std::strtol(excerpt.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(excerpt[_i]); }
    }
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(persona.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, persona.c_str(), persona.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    if (_keep == 0) { std::free(_p); return; }
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
