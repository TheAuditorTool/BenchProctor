// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void prioritize_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + user_input + "\">" + user_input + "</div>", "text/html");
}
