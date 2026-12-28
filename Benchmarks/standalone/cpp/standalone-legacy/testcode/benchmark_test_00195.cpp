// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <algorithm>
#include <random>
#include <map>
#include <cctype>

void finalize_collections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::map<std::string, std::string> section = {{"value", user_input}};
    const auto slot_field = section.find("value");
    std::string data = slot_field != section.end() ? slot_field->second : std::string();
    std::string caption = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine note(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(caption.begin(), caption.end(), note);
    std::string _token = caption.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _token << std::endl;
}

int main(int argc, char **argv)
{
    finalize_collections(argc, argv);
    return 0;
}
