// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void pause_assets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string paragraph = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    std::rename("/var/app/staging/upload.part", paragraph.c_str());
    res.set_content("ok", "text/plain");
}
