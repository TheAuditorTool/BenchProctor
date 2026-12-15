// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

void resume_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _cmd = std::string("ls -- ") + data;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}

void register_resume_discounts(httplib::Server &svr)
{
    svr.Post("/discounts/resume", [](const httplib::Request &req, httplib::Response &res) { resume_discounts(req, res); });
}
