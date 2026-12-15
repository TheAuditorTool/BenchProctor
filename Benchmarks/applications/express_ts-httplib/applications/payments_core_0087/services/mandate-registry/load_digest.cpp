// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <memory>
#include <pwd.h>
#include <map>
#include "httplib.h"

void load_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("X-Custom-Header");
    const std::map<std::string, std::string> _lookup = {{"value", subtitle}};
    const auto _found_value = _lookup.find("value");
    std::string disbursement = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = disbursement;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::unique_ptr<char[]> _p(new char[disbursement.size() + 1]);
    std::strcpy(_p.get(), disbursement.c_str());
    if (std::strchr(_p.get(), ';') != nullptr) return;
    std::cout << _p.get() << std::endl;
    res.set_content("ok", "text/plain");
}
