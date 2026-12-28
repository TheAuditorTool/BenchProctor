// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void finalize_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}

void register_finalize_trainings(httplib::Server &svr)
{
    svr.Post("/trainings/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_trainings(req, res); });
}
