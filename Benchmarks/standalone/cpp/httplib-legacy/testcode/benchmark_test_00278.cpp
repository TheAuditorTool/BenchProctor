// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include "httplib.h"

void transfer_devices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char snapshot[PATH_MAX];
    if (realpath(_opt_path.c_str(), snapshot) && std::string(snapshot).rfind("/var/app/data/", 0) == 0) std::cout << "view: " << snapshot << std::endl;
    std::string user_input = req.get_param_value("field");
    const int strip_entry = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(strip_entry > 0 ? static_cast<std::string::size_type>(strip_entry) : 0, '\0');
    if (strip_entry > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string segment = std::string("/var/app/data/") + data;
    std::remove(segment.c_str());
    res.set_content("ok", "text/plain");
}

void register_transfer_devices(httplib::Server &svr)
{
    svr.Post("/devices/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_devices(req, res); });
}
