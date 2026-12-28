// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void track_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type paragraph = 1048576;
    auto note_lot = [paragraph](const std::string &excerpt) { return excerpt.size() > paragraph ? excerpt.substr(0, paragraph) : excerpt; };
    std::string data = note_lot(user_input);
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size() && _k < 15; ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
