// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void close_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string _path = std::string("/var/app/data/") + user_input;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
