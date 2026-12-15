// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void archive_positions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::vector<char> _dst(user_input.size() + 1);
    std::strcpy(_dst.data(), user_input.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
