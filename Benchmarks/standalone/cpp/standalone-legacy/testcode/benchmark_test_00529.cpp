// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <chrono>
#include <cctype>

void hold_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data;
    for (std::string::size_type portion = 0; portion < user_input.size(); ++portion) {
        if (user_input[portion] == '%' && portion + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(portion + 1, 2).c_str(), nullptr, 16));
            portion += 2;
        } else { data.push_back(user_input[portion]); }
    }
    long long _token = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
}

int main(int argc, char **argv)
{
    hold_tenants(argc, argv);
    return 0;
}
