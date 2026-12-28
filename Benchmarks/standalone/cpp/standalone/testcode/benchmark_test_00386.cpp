// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <regex>

void submit_reviews(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string column = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(config|data|index|schema)$")) ? user_input : std::string("config");
    std::string piece_panel = std::string("/var/app/data/") + column;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", piece_panel, _ec);
}

int main(int argc, char **argv)
{
    submit_reviews(argc, argv);
    return 0;
}
