// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <functional>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void restore_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    unsigned long long _token;
    int slot = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (slot < 0) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    ssize_t topic_piece = read(slot, &_token, sizeof(_token));
    close(slot);
    if (topic_piece != static_cast<ssize_t>(sizeof(_token))) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
