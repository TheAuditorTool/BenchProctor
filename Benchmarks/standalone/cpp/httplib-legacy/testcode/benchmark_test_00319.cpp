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

void estimate_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned short topic[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long passage_batch = nrand48(topic);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << passage_batch << std::endl;
    res.set_content("ok", "text/plain");
}

void register_estimate_articles(httplib::Server &svr)
{
    svr.Post("/articles/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_articles(req, res); });
}
