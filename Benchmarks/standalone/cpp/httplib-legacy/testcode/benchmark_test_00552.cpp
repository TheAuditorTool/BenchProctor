// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include "httplib.h"

void schedule_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::ostringstream sentence;
    sentence << user_input;
    std::string data = sentence.str();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}

void register_schedule_packages(httplib::Server &svr)
{
    svr.Post("/packages/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_packages(req, res); });
}
