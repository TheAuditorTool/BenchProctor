// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void rank_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_rank_batches(httplib::Server &svr)
{
    svr.Post("/batches/rank", [](const httplib::Request &req, httplib::Response &res) { rank_batches(req, res); });
}
