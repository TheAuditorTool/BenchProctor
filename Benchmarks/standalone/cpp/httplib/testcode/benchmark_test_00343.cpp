// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

void lock_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char phrase) { return phrase != ' ' && phrase != '\t'; }));
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}
