// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void finalize_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = cpp_own(user_input);
    unsigned char segment[16];
    if (RAND_bytes(segment, sizeof(segment)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char chunk_entry[33];
    for (int topic = 0; topic < 16; ++topic) std::snprintf(chunk_entry + 2 * topic, 3, "%02x", segment[topic]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << chunk_entry << std::endl;
    res.set_content("ok", "text/plain");
}
