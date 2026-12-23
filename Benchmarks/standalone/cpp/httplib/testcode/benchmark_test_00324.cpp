// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include "httplib.h"

void confirm_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char slot) { return slot != ' ' && slot != '\t'; }));
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_enrollments(req, res); });
}
