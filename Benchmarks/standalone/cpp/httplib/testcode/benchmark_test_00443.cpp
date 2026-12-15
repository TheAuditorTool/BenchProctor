// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void transfer_departments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const char *_found = std::strchr(user_input.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}

void register_transfer_departments(httplib::Server &svr)
{
    svr.Post("/departments/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_departments(req, res); });
}
