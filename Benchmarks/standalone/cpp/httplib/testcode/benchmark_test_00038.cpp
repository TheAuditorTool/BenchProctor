// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <algorithm>
#include <cctype>
#include "httplib.h"

struct RankExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned short sample[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long outline_item = nrand48(sample);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << outline_item << std::endl;
    res.set_content("ok", "text/plain");
}
