// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void transfer_rewards(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> record = {user_input, std::string()};
    const auto block_card = std::find_if(record.begin(), record.end(), [](const std::string &card_extent) { return !card_extent.empty(); });
    std::string data = block_card != record.end() ? *block_card : std::string();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "listing=" << _opt_text << '\n';
    std::vector<char> _dst(data.size() + 1);
    std::strcpy(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
}

int main(int argc, char **argv)
{
    transfer_rewards(argc, argv);
    return 0;
}
