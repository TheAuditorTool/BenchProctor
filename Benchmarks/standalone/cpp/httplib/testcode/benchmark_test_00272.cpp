// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void resume_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char _dst[32];
    std::sprintf(_dst, "user=%s", user_input.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}

void register_resume_rewards(httplib::Server &svr)
{
    svr.Post("/rewards/resume", [](const httplib::Request &req, httplib::Response &res) { resume_rewards(req, res); });
}
