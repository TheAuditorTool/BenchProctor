// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("User-Agent");
    std::string::size_type _trim_end = notice.size();
    while (_trim_end > 0 && (notice[_trim_end - 1] == ' ' || notice[_trim_end - 1] == '\t')) --_trim_end;
    std::string memo = notice.substr(0, _trim_end);
    std::string _seen = memo;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(memo.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    const bool _line = _part.find('\n') != std::string::npos;
    std::cout << (_line ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
