// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct JournalItem { std::string detail; };
struct ShowDepositsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowDepositsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    JournalItem sheet_piece{user_input};
    std::string data = sheet_piece.detail;
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    const long long summary_strip = static_cast<long long>(_qty) * _unit_cents;
    if (summary_strip < std::numeric_limits<int>::min() || summary_strip > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _total = static_cast<int>(summary_strip);
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
