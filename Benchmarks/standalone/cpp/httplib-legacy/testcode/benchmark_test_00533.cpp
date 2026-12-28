// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void review_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned long long _token;
    int heading = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (heading < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t summary_strip = read(heading, &_token, sizeof(_token));
    close(heading);
    if (summary_strip != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
