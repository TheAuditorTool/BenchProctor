// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include "httplib.h"

void resume_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data;
    for (std::string::size_type draft = 0; draft < user_input.size(); ++draft) {
        if (user_input[draft] == '%' && draft + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(draft + 1, 2).c_str(), nullptr, 16));
            draft += 2;
        } else { data.push_back(user_input[draft]); }
    }
    const std::string _opt = req.get_param_value("format");
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "showing format " << _opt_copy.get() << std::endl;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
