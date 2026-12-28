// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include "httplib.h"

void track_appointments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char snapshot[PATH_MAX];
    if (realpath(_opt_path.c_str(), snapshot) && std::string(snapshot).rfind("/var/app/data/", 0) == 0) std::cout << "view: " << snapshot << std::endl;
    std::string user_input = req.get_param_value("field");
    const int record_piece = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(record_piece > 0 ? static_cast<std::string::size_type>(record_piece) : 0, '\0');
    if (record_piece > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string heading = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    std::remove(heading.c_str());
    res.set_content("ok", "text/plain");
}

void register_track_appointments(httplib::Server &svr)
{
    svr.Post("/appointments/track", [](const httplib::Request &req, httplib::Response &res) { track_appointments(req, res); });
}
