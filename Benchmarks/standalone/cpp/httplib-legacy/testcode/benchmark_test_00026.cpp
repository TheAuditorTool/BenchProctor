// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include "httplib.h"

void notify_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    res.set_redirect(data, 302);
}
