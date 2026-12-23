// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void assign_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type summary = 1048576;
    auto snapshot_lot = [summary](const std::string &item) { return item.size() > summary ? item.substr(0, summary) : item; };
    std::string data = snapshot_lot(user_input);
    std::string subject = std::string("/var/app/data/") + data;
    std::ifstream _in(subject);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
