// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <algorithm>
#include <cctype>
#include "httplib.h"

void resume_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned long long _token;
    int excerpt_lot = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (excerpt_lot < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t sentence = read(excerpt_lot, &_token, sizeof(_token));
    close(excerpt_lot);
    if (sentence != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
