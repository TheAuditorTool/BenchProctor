// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <algorithm>
#include "httplib.h"

struct ShowDevicesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowDevicesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _path = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
