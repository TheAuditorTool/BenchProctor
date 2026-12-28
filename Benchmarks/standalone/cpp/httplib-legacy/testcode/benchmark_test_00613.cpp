// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void publish_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::ostringstream fragment;
    fragment << user_input;
    std::string data = fragment.str();
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep) std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_publish_carriers(httplib::Server &svr)
{
    svr.Post("/carriers/publish", [](const httplib::Request &req, httplib::Response &res) { publish_carriers(req, res); });
}
