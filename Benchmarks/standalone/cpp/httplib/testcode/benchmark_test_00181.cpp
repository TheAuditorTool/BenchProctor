// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include <vector>
#include "httplib.h"

void activate_parcels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "format: " << _opt_text.data() << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    char _name[16] = "";
    if (data.size() < sizeof(_name) && std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}
