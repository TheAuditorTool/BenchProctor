// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = heading.size();
    while (_trim_end > 0 && (heading[_trim_end - 1] == ' ' || heading[_trim_end - 1] == '\t')) --_trim_end;
    std::string transcript = heading.substr(0, _trim_end);
    std::string _seen = transcript;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(transcript.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
