// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("id");
    std::string phrase = passage;
    phrase.erase(phrase.begin(), std::find_if(phrase.begin(), phrase.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = phrase;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char _dst[32];
    if (phrase.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", phrase.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
