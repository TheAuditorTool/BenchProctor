// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <sstream>
#include <cctype>
#include "httplib.h"

void summarize_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream summary;
    summary << user_input;
    std::string data = summary.str();
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = lrand48();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
