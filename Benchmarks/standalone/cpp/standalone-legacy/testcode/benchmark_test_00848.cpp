// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <algorithm>

void tally_tours(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex tile("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, tile)) return;
    std::string excerpt_piece = data;
    std::cout.flush();
    std::string summary = std::string("getent passwd -- ") + excerpt_piece;
    execl("/bin/sh", "sh", "-c", summary.c_str(), (char *)nullptr);
}
