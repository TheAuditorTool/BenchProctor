// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void show_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + user_input + "\">" + user_input + "</div>", "text/html");
}
