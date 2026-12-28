// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <map>
#include <cctype>

void reassign_vouchers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> portion = {{"value", user_input}};
    const std::map<std::string, std::string> card_group = {{"value", ""}, {"mode", "plain"}};
    portion.insert(card_group.begin(), card_group.end());
    std::string data = portion["value"];
    std::srand((unsigned)std::time(nullptr));
    int _token = std::rand();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
}

int main(int argc, char **argv)
{
    reassign_vouchers(argc, argv);
    return 0;
}
