// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void tally_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    res.set_redirect(data, 302);
}

void register_tally_grants(httplib::Server &svr)
{
    svr.Post("/grants/tally", [](const httplib::Request &req, httplib::Response &res) { tally_grants(req, res); });
}
