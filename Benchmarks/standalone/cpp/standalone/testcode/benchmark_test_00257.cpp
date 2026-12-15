// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <filesystem>
#include <algorithm>

void reassign_quotes(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string arg = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::ifstream _in(arg);
    if (_in.is_open()) _in.close();
}
