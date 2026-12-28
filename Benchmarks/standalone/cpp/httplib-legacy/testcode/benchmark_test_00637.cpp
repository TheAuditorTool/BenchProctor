// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include <vector>
#include "httplib.h"

void detail_agreements(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_param_value("field");
    std::ostringstream sample;
    sample << user_input;
    std::string data = sample.str();
    char *_dst = new char[16];
    size_t sentence_sheet = data.size();
    std::memcpy(_dst, data.c_str(), sentence_sheet + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
