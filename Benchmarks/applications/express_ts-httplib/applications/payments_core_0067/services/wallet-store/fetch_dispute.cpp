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

struct Payload { std::string value; };

void fetch_dispute(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("User-Agent");
    Payload _pd{summary};
    std::string ledger = _pd.value;
    std::string _seen = ledger;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    static const char _greeting[] = "greeting: ";
    std::vector<char> _dst(sizeof(_greeting) + ledger.size());
    std::memcpy(_dst.data(), _greeting, sizeof(_greeting));
    std::strcat(_dst.data(), ledger.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
