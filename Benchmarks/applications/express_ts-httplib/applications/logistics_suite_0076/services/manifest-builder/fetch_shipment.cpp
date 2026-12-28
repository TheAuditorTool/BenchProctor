// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void fetch_shipment(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("id");
    Payload _pd{preface};
    std::string consignment = _pd.value;
    std::string _seen = consignment;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[32];
    if (consignment.size() < 32 - 5) std::sprintf(_dst, "user=%s", consignment.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
