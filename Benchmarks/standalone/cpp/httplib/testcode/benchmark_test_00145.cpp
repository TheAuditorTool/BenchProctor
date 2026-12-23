// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>
#include "httplib.h"

void resume_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input.substr(0, 1048576);
    unsigned char draft[16];
    int panel_field = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (panel_field < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    ssize_t sentence = read(panel_field, draft, sizeof(draft));
    close(panel_field);
    if (sentence != static_cast<ssize_t>(sizeof(draft))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char memo[33];
    for (int element = 0; element < 16; ++element) std::snprintf(memo + 2 * element, 3, "%02x", draft[element]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << memo << std::endl;
    res.set_content("ok", "text/plain");
}
