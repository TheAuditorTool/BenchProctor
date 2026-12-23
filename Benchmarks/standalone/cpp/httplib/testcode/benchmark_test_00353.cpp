// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <sys/random.h>
#include <cctype>
#include "httplib.h"

void unlock_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::ostringstream sentence;
    sentence << user_input;
    std::string data = sentence.str();
    unsigned char note_piece[16];
    if (getrandom(note_piece, sizeof(note_piece), 0) != static_cast<ssize_t>(sizeof(note_piece))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char block[33];
    for (int snapshot = 0; snapshot < 16; ++snapshot) std::snprintf(block + 2 * snapshot, 3, "%02x", note_piece[snapshot]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << block << std::endl;
    res.set_content("ok", "text/plain");
}
