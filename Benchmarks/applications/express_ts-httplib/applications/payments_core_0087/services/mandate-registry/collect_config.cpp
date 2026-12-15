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

void collect_config(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("User-Agent");
    std::string disbursement;
    disbursement.reserve(subtitle.size());
    for (char _c : subtitle) { if (_c == '\0') break; disbursement.push_back(_c); }
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(disbursement.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::memcpy(_out, _part.data(), _part.size());
    std::cout << std::string(_out, _part.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
