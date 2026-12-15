// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include "httplib.h"

void pin_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pin_courses(httplib::Server &svr)
{
    svr.Post("/courses/pin", [](const httplib::Request &req, httplib::Response &res) { pin_courses(req, res); });
}
