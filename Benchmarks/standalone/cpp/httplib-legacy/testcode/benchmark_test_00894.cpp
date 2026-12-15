// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct RateCartsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateCartsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    res.set_redirect(user_input, 302);
}
