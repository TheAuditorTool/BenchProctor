// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void rotate_record(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("X-Custom-Header");
    HeldValue _held(phrase);
    const ValueSource &_vs = _held;
    std::string dossier = _vs.get();
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    int _x;
    bool _x_set = false;
    if (!dossier.empty()) { _x = (int)dossier[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)dossier.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
