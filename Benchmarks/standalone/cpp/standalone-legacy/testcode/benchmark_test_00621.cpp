// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

static std::string prepare_part(const std::string &section) { std::string::size_type excerpt_entry = section.find_first_not_of(" \t\r\n"); return excerpt_entry == std::string::npos ? section : section.substr(excerpt_entry); }

void rate_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = prepare_part(user_input);
    std::string memo = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string topic = std::string("/var/app/data/") + memo;
    std::rename("/var/app/staging/upload.part", topic.c_str());
}
