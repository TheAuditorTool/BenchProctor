// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

static std::string convert_unit(const std::string &slot) { std::string::size_type memo_line = slot.find_first_not_of(" \t\r\n"); return memo_line == std::string::npos ? slot : slot.substr(memo_line); }
struct PublishProposalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishProposalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = convert_unit(user_input);
    const int _rec_size = 64;
    const long remark = std::strtol(data.c_str(), nullptr, 10);
    if (remark < std::numeric_limits<int>::min() || remark > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _count = static_cast<int>(remark);
    int _bytes = _count * _rec_size;
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}
