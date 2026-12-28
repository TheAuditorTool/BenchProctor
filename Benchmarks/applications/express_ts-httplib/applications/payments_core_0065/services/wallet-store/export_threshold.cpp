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

void export_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.get_header_value("X-Custom-Header");
    HeldValue _held(paragraph);
    const ValueSource &_vs = _held;
    std::string remittance = _vs.get();
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (remittance == _a) { _picked = _a; break; }
    std::string ledger = std::string("/var/app/data/") + _picked;
    std::remove(ledger.c_str());
    res.set_content("ok", "text/plain");
}
