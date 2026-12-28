// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct RegisterField { std::string topic; };

void approve_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    RegisterField field_slip{user_input};
    std::string data = field_slip.topic;
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
