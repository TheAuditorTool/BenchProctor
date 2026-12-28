// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>

void merge_accounts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string item = std::string("/var/app/data/") + user_input;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", item, _ec);
}

int main(int argc, char **argv)
{
    merge_accounts(argc, argv);
    return 0;
}
