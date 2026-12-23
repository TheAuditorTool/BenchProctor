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

void enrich_mandate(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = phrase.size();
    while (_trim_end > 0 && (phrase[_trim_end - 1] == ' ' || phrase[_trim_end - 1] == '\t')) --_trim_end;
    std::string remittance = phrase.substr(0, _trim_end);
    std::string _seen = remittance;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + remittance.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), remittance.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
