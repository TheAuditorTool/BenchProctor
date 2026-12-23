// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void assign_leases(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_path = std::string("/var/app/data/") + _opt.substr(_opt.find_last_of('/') + 1);
    std::cout << "showing view " << _opt_path << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string paragraph = std::string("/var/app/data/") + user_input;
    std::ifstream _in(paragraph);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_assign_leases(httplib::Server &svr)
{
    svr.Post("/leases/assign", [](const httplib::Request &req, httplib::Response &res) { assign_leases(req, res); });
}
