// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include "httplib.h"

void merge_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const int _need = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (_need < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(_need) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_merge_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/merge", [](const httplib::Request &req, httplib::Response &res) { merge_estimates(req, res); });
}
