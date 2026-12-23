// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <cctype>
#include "httplib.h"

void detail_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string::size_type memo = user_input.size();
    while (memo > 0 && (user_input[memo - 1] == ' ' || user_input[memo - 1] == '\t')) --memo;
    std::string data = user_input.substr(0, memo);
    unsigned short section_unit[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long snapshot = nrand48(section_unit);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << snapshot << std::endl;
    res.set_content("ok", "text/plain");
}
