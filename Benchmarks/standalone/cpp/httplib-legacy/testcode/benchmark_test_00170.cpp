// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void close_jobs(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing format " << _opt_text.data() << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    char *_dst = new char[16];
    size_t remark = user_input.size();
    if (remark > 15) remark = 15;
    std::memcpy(_dst, user_input.c_str(), remark);
    _dst[remark] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
