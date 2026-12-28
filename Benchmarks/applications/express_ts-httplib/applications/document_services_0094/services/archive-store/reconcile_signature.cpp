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

void reconcile_signature(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_param_value("field");
    HeldValue _held(wording);
    const ValueSource &_vs = _held;
    std::string addendum = _vs.get();
    std::string _seen = addendum;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[addendum.size() + 1];
    std::string::size_type _k = 0;
    for (; _k < addendum.size(); ++_k) _dst[_k] = addendum[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
