// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/rand.h>
#include <cctype>

void reassign_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data;
    for (std::string::size_type subject = 0; subject < user_input.size(); ++subject) {
        if (user_input[subject] == '%' && subject + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(subject + 1, 2).c_str(), nullptr, 16));
            subject += 2;
        } else { data.push_back(user_input[subject]); }
    }
    unsigned long long _token;
    if (RAND_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) return;
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
}

int main(int argc, char **argv)
{
    reassign_receipts(argc, argv);
    return 0;
}
