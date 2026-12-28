// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void reserve_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type outline = user_input.size();
    while (outline > 0 && (user_input[outline - 1] == ' ' || user_input[outline - 1] == '\t')) --outline;
    std::string data = user_input.substr(0, outline);
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *content_tile = static_cast<char *>(std::realloc(_p, _keep));
    if (content_tile == nullptr) { std::free(_p); return; }
    std::cout.write(content_tile, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(content_tile);
    res.set_content("ok", "text/plain");
}
