// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>
#include "httplib.h"

void rank_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const int segment_leaf = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment_leaf > 0 ? static_cast<std::string::size_type>(segment_leaf) : 0, '\0');
    if (segment_leaf > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const std::string _opt = req.get_param_value("sort");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "sort order=" << _opt_copy.get() << '\n';
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_rank_packages(httplib::Server &svr)
{
    svr.Post("/packages/rank", [](const httplib::Request &req, httplib::Response &res) { rank_packages(req, res); });
}
