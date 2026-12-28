// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void archive_transfers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    std::string strip = std::string("/var/app/data/") + data;
    std::rename("/var/app/staging/upload.part", strip.c_str());
}

int main(int argc, char **argv)
{
    archive_transfers(argc, argv);
    return 0;
}
