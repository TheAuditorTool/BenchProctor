// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void plan_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}
