// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <functional>
#include "httplib.h"

struct TallyMembershipsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyMembershipsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    std::string _path = std::string("/var/app/data/") + data;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
