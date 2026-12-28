// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include <vector>
#include "httplib.h"

void update_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    struct VolumeGroup { int id; std::vector<char> name; };
    VolumeGroup *_prof = new VolumeGroup{1, std::vector<char>(data.size() + 1)};
    std::strcpy(_prof->name.data(), data.c_str());
    std::cout << _prof->id << " " << _prof->name.data() << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}

void register_update_channels(httplib::Server &svr)
{
    svr.Post("/channels/update", [](const httplib::Request &req, httplib::Response &res) { update_channels(req, res); });
}
