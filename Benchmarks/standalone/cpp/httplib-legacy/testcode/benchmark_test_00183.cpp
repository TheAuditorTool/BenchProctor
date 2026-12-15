// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include "httplib.h"

void split_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _pool = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine _eng(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(_pool.begin(), _pool.end(), _eng);
    std::string _token = _pool.substr(0, 10);
    std::cout << "token for " << data << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
