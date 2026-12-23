// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include "httplib.h"

struct LockQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type sample = 0; sample < user_input.size(); ++sample) {
        if (user_input[sample] == '%' && sample + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(sample + 1, 2).c_str(), nullptr, 16));
            sample += 2;
        } else { data.push_back(user_input[sample]); }
    }
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
