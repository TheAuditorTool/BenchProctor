// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string regroup_card(const std::string &portion) { std::string::size_type sample_piece = portion.find_first_not_of(" \t\r\n"); return sample_piece == std::string::npos ? portion : portion.substr(sample_piece); }

void notify_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = regroup_card(user_input);
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    int _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
