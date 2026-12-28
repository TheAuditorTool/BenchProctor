// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Custom-Header");
    std::string disbursement;
    try { disbursement = phrase.substr(phrase.find_first_not_of(" \t")); } catch (const std::out_of_range &) { disbursement.clear(); }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::size_t _cap = std::strtoul(disbursement.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *_grown = static_cast<char *>(std::realloc(_buf, _cap));
    if (_grown == nullptr) { std::free(_buf); return; }
    _buf = _grown;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
