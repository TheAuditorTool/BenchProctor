// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_decision(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Custom-Header");
    std::string _seen = remark;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(remark.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::memcpy(_out, _part.data(), _part.size());
    std::cout << std::string(_out, _part.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
