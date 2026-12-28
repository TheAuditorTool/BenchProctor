// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void merge_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    int _x;
    bool chunk_group = false;
    if (!data.empty()) { _x = (int)data[0]; chunk_group = true; }
    if (chunk_group) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
