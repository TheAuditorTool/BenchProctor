// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void reconcile_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    unsigned long long _token;
    if (RAND_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
