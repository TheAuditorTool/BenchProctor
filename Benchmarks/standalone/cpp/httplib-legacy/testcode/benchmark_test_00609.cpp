// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <cctype>
#include "httplib.h"

void transfer_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    srand48(static_cast<long>(std::time(nullptr)));
    long segment = lrand48();
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << segment << std::endl;
    res.set_content("ok", "text/plain");
}
