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

void collect_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = phrase.size();
    while (_trim_end > 0 && (phrase[_trim_end - 1] == ' ' || phrase[_trim_end - 1] == '\t')) --_trim_end;
    std::string dossier = phrase.substr(0, _trim_end);
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    size_t _n = dossier.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, dossier.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
