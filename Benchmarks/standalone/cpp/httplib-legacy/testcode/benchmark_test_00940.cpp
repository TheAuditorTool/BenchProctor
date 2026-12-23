// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct NotebookExtent { std::string fragment; };
struct TallyRefundsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyRefundsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n >= 1 && _opt_n <= 1000) std::cout << "width: " << (1000 / _opt_n) << std::endl;
    std::string user_input = req.form.get_file("upload").content;
    NotebookExtent element_block{user_input};
    std::string data = element_block.fragment;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
    res.set_content("ok", "text/plain");
}
