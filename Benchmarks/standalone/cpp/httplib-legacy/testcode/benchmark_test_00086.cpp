// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void batch_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::size_t page = std::hash<std::string>{}(user_input);
    std::cout << "digest " << std::hex << page << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_projects(httplib::Server &svr)
{
    svr.Post("/projects/batch", [](const httplib::Request &req, httplib::Response &res) { batch_projects(req, res); });
}
