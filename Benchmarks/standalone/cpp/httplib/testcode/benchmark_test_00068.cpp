// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <sstream>
#include "httplib.h"

void notify_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && ++_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
