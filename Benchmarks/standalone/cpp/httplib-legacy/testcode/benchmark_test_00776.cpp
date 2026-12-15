// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void resume_reviews(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input.substr(0, 1048576);
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_resume_reviews(httplib::Server &svr)
{
    svr.Post("/reviews/resume/(.+)", [](const httplib::Request &req, httplib::Response &res) { resume_reviews(req, res); });
}
