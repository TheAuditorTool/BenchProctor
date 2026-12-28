// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void show_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    for (std::string::size_type caption_extent = 0; caption_extent < user_input.size(); ++caption_extent) {
        if (user_input[caption_extent] == '%' && caption_extent + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(caption_extent + 1, 2).c_str(), nullptr, 16));
            caption_extent += 2;
        } else { data.push_back(user_input[caption_extent]); }
    }
    unsigned long long _token;
    int outline = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (outline < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t sentence = read(outline, &_token, sizeof(_token));
    close(outline);
    if (sentence != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
