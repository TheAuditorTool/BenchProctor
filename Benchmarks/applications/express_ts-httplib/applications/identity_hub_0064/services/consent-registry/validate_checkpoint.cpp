// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void validate_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("id");
    std::string persona = cpp_own(passage);
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(persona.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}
