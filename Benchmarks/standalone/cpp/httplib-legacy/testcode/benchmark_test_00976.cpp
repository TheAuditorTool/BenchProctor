// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct CloseLotsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseLotsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = cpp_own(user_input);
    unsigned char note[16];
    if (RAND_bytes(note, sizeof(note)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char fragment_sheet[33];
    for (int segment = 0; segment < 16; ++segment) std::snprintf(fragment_sheet + 2 * segment, 3, "%02x", note[segment]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << fragment_sheet << std::endl;
    res.set_content("ok", "text/plain");
}
