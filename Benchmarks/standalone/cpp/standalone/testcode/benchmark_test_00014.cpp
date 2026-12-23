// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

struct GazetteStrip { std::string panel; };

void close_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazetteStrip extent_tile{user_input};
    std::string data = extent_tile.panel;
    std::string extent = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string posting = std::string("/var/app/data/") + extent;
    std::remove(posting.c_str());
}
