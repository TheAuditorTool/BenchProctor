// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PamphletSlip { std::string subject; };

void submit_orders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    PamphletSlip part_row{user_input};
    std::string data = part_row.subject;
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
