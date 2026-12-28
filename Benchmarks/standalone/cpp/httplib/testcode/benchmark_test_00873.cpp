// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <algorithm>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void track_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned long long _token;
    int content = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (content < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t content_slip = read(content, &_token, sizeof(_token));
    close(content);
    if (content_slip != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
