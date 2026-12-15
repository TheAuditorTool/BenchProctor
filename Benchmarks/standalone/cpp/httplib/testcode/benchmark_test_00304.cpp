// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void batch_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    char _name[16] = "";
    if (data.size() < sizeof(_name) && std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/batch", [](const httplib::Request &req, httplib::Response &res) { batch_payouts(req, res); });
}
