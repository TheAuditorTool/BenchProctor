// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

void prioritize_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int panel_field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(panel_field > 0 ? static_cast<std::string::size_type>(panel_field) : 0, '\0');
    if (panel_field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned long long _token;
    if (RAND_priv_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
