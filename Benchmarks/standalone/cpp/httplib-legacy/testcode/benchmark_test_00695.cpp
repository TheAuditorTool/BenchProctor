// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void reassign_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string heading = data;
    for (size_t slot_group = heading.find("../"); slot_group != std::string::npos; slot_group = heading.find("../", slot_group)) heading.erase(slot_group, 3);
    std::string subject = std::string("/var/app/data/") + heading;
    std::rename("/var/app/staging/upload.part", subject.c_str());
    res.set_content("ok", "text/plain");
}
