// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void summarize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("id");
    Payload _pd{snippet};
    std::string inquiry = _pd.value;
    std::string _seen = inquiry;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x = 0;
    if (!inquiry.empty()) _x = (int)inquiry[0];
    std::cout << (_x + (int)inquiry.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
