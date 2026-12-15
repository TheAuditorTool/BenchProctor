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

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void prune_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("User-Agent");
    HeldValue _held(phrase);
    const ValueSource &_vs = _held;
    std::string parcel = _vs.get();
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _name(parcel.size() + 1);
    if (std::sscanf(parcel.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}
