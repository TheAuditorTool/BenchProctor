// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("X-Custom-Header");
    std::string::size_type _trim_end = summary.size();
    while (_trim_end > 0 && (summary[_trim_end - 1] == ' ' || summary[_trim_end - 1] == '\t')) --_trim_end;
    std::string restock = summary.substr(0, _trim_end);
    std::string _seen = restock;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(restock.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::cout.write(_part.data(), static_cast<std::streamsize>(_part.size()));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
