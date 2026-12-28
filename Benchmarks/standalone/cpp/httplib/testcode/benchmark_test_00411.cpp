// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <stdexcept>
#include "httplib.h"

void notify_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string note = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", note, _ec);
    res.set_content("ok", "text/plain");
}
