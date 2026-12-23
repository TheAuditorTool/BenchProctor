// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <map>

void unlock_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> portion = {{"value", user_input}};
    const auto cell_field = portion.find("value");
    std::string data = cell_field != portion.end() ? cell_field->second : std::string();
    std::string sentence = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", sentence, _ec);
}
