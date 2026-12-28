// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void merge_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    const int excerpt = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(excerpt > 0 ? static_cast<std::string::size_type>(excerpt) : 0, '\0');
    if (excerpt > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type row_group = data.rfind('.');
    if (row_group == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, row_group);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_merge_patients(httplib::Server &svr)
{
    svr.Post("/patients/merge", [](const httplib::Request &req, httplib::Response &res) { merge_patients(req, res); });
}
