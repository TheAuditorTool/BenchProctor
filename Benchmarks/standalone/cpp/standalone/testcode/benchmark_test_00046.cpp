// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void split_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type piece = 0; piece < user_input.size(); ++piece) {
        if (user_input[piece] == '%' && piece + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(piece + 1, 2).c_str(), nullptr, 16));
            piece += 2;
        } else { data.push_back(user_input[piece]); }
    }
    static const std::regex slot_stack("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string item = data.size() <= 256 && std::regex_match(data, slot_stack) ? data : std::string("default");
    std::cout.flush();
    std::string record = std::string("getent passwd -- ") + item;
    execl("/bin/sh", "sh", "-c", record.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    split_tenants(argc, argv);
    return 0;
}
