// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void estimate_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + data + "\">" + data + "</div>", "text/html");
}

void register_estimate_visits(httplib::Server &svr)
{
    svr.Post("/visits/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_visits(req, res); });
}
