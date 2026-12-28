// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <limits>
#include "httplib.h"

struct SummarizeReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeReturnsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::ostringstream piece;
    piece << user_input;
    std::string data = piece.str();
    const std::string _opt = req.get_param_value("per_page");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows;
    std::memset(&_opt_rows, 0, sizeof(_opt_rows));
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "showing page size " << _opt_rows << std::endl;
    struct { int id; int flags; } _rec;
    bool detail_leaf = false;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) { _rec.flags = data.back() == '!' ? 1 : 0; detail_leaf = true; }
    std::cout << _rec.id << " " << (detail_leaf ? _rec.flags : 0) << std::endl;
    res.set_content("ok", "text/plain");
}
