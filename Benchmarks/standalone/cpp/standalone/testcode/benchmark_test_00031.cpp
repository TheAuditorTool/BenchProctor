// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>

void settle_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    data.reserve(user_input.size());
    for (char sheet : user_input) { if (sheet == '\0') break; data.push_back(sheet); }
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "listing: " << _opt_text << std::endl;
    const int element_group = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (element_group < 0) return;
    std::vector<char> _dst(static_cast<std::size_t>(element_group) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
}
