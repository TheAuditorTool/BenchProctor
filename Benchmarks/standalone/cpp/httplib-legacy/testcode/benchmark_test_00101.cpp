// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void pause_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type note = 1048576;
    auto chunk_piece = [note](const std::string &chunk) { return chunk.size() > note ? chunk.substr(0, note) : chunk; };
    std::string data = chunk_piece(user_input);
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *row = static_cast<char *>(std::realloc(_buf, _cap));
    do {
        if (row == nullptr) break;
        _buf = row;
        std::cout << _buf << " " << _cap << std::endl;
    } while (0);
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
