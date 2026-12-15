// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("field");
    std::string::size_type _trim_end = synopsis.size();
    while (_trim_end > 0 && (synopsis[_trim_end - 1] == ' ' || synopsis[_trim_end - 1] == '\t')) --_trim_end;
    std::string citation = synopsis.substr(0, _trim_end);
    std::string _seen = citation;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _dst(citation.size() + 1);
    std::strcpy(_dst.data(), citation.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
