// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

struct MergeForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::ostringstream clause;
    clause << user_input;
    std::string data = clause.str();
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
    res.set_content("ok", "text/plain");
}
