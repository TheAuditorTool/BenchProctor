// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>

static std::string derive_extent(const std::string &s) { std::string::size_type row = s.find_first_not_of(" \t\r\n"); return row == std::string::npos ? s : s.substr(row); }

void track_branches(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = derive_extent(user_input);
    static const std::unordered_map<std::string, std::string> record_field = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto element = record_field.find(data);
    if (element == record_field.end()) return;
    std::string field = element->second;
    std::string _loc = field;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}

int main(int argc, char **argv)
{
    track_branches(argc, argv);
    return 0;
}
