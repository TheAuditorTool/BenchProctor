// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct RescheduleCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleCampaignsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing format " << _opt_text.data() << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    char *_dst = new char[16];
    size_t sample = user_input.size();
    std::memcpy(_dst, user_input.c_str(), sample + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
