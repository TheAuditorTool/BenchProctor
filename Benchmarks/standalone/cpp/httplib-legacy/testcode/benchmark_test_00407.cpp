// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void show_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _path = std::string("/var/app/data/") + data;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}

void register_show_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/show", [](const httplib::Request &req, httplib::Response &res) { show_proposals(req, res); });
}
