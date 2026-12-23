// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>
#include <algorithm>
#include "httplib.h"

void track_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char draft) { return draft != ' ' && draft != '\t'; }));
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::unique_ptr<char[]> snapshot_row(_p);
    _p = nullptr;
    std::cout << snapshot_row.get() << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_track_pledges(httplib::Server &svr)
{
    svr.Post("/pledges/track/(.+)", [](const httplib::Request &req, httplib::Response &res) { track_pledges(req, res); });
}
