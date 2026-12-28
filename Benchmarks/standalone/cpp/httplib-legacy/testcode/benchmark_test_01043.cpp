// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct EstimateReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    const std::string::size_type memo = 1048576;
    auto sentence_extent = [memo](const std::string &notice_strip) { return notice_strip.size() > memo ? notice_strip.substr(0, memo) : notice_strip; };
    std::string data = sentence_extent(user_input);
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    do {
        if (_n == 0) break;
        std::memset(_p, 0, _n + 1);
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
