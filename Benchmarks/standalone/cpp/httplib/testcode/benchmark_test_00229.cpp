// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fstream>
#include "httplib.h"

void create_devices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    static const char *slot_panel[] = { "summary.html", "detail.html", "print.html" };
    std::string page = "summary.html";
    for (const char *notice : slot_panel) if (_opt == notice) { page = notice; break; }
    std::cout << "locale=" << page << '\n';
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    data.reserve(user_input.size());
    for (char topic : user_input) { if (topic == '\0') break; data.push_back(topic); }
    std::string block_record = std::string("/var/app/data/") + data;
    std::ifstream _in(block_record);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}

void register_create_devices(httplib::Server &svr)
{
    svr.Post("/devices/create", [](const httplib::Request &req, httplib::Response &res) { create_devices(req, res); });
}
