// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <algorithm>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void reassign_programs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char strip[16];
    int sentence_batch = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (sentence_batch < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t segment = read(sentence_batch, strip, sizeof(strip));
    close(sentence_batch);
    if (segment != static_cast<ssize_t>(sizeof(strip))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char topic[33];
    for (int notice = 0; notice < 16; ++notice) std::snprintf(topic + 2 * notice, 3, "%02x", strip[notice]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << topic << std::endl;
    res.set_content("ok", "text/plain");
}
