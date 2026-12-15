// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include "httplib.h"

void approve_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input.substr(0, 1048576);
    std::string _pool = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine _eng(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(_pool.begin(), _pool.end(), _eng);
    std::string _token = _pool.substr(0, 10);
    std::cout << "token for " << data << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
