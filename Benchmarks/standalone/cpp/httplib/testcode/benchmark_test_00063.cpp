// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void settle_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    int _x;
    bool _x_set = false;
    if (!data.empty()) { _x = (int)data[0]; _x_set = true; }
    if (_x_set) std::cout << (_x + (int)data.size()) << std::endl;
    res.set_content("ok", "text/plain");
}
