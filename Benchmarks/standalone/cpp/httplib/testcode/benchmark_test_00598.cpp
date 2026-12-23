// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <sstream>
#include "httplib.h"

void estimate_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream clause_row;
    clause_row << user_input;
    std::string data = clause_row.str();
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_estimate_tenants(httplib::Server &svr)
{
    svr.Post("/tenants/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_tenants(req, res); });
}
