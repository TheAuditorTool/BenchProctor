// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <limits>
#include "httplib.h"

void rotate_config(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("id");
    std::string parcel;
    try { parcel = subject.substr(subject.find_first_not_of(" \t")); } catch (const std::out_of_range &) { parcel.clear(); }
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(parcel.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    const std::string _content(_buf);
    if (static_cast<std::size_t>(_i) < _content.size()) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
