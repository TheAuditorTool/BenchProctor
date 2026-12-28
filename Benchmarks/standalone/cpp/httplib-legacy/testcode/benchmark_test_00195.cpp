// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct LockVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void LockVehiclesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string subject = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string record_row = std::string("grep -- ") + subject + " /var/log/app.log";
    FILE *sample = popen(record_row.c_str(), "r");
    if (sample) pclose(sample);
    res.set_content("ok", "text/plain");
}
