// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include <vector>
#include "httplib.h"

void transfer_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_param_value("field");
    std::ostringstream sample;
    sample << user_input;
    std::string data = sample.str();
    size_t item_line = data.size();
    char *_dst = new char[item_line + 1];
    std::memcpy(_dst, data.c_str(), item_line + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_transfer_timesheets(httplib::Server &svr)
{
    svr.Post("/timesheets/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_timesheets(req, res); });
}
