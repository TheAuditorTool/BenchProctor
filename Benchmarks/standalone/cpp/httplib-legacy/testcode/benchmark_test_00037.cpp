// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct TrackJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackJobsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::string::size_type passage = 1048576;
    auto card_field = [passage](const std::string &outline_group) { return outline_group.size() > passage ? outline_group.substr(0, passage) : outline_group; };
    std::string data = card_field(user_input);
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
    res.set_content("ok", "text/plain");
}
