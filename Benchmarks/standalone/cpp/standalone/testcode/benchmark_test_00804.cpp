// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <limits>

void pin_reviews(int, char **)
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
    std::string data;
    for (std::string::size_type block = 0; block < user_input.size(); ++block) {
        if (user_input[block] == '%' && block + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(block + 1, 2).c_str(), nullptr, 16));
            block += 2;
        } else { data.push_back(user_input[block]); }
    }
    const int segment_entry = 1999;
    const long section = std::strtol(data.c_str(), nullptr, 10);
    if (section < std::numeric_limits<int>::min() || section > std::numeric_limits<int>::max()) return;
    int note = static_cast<int>(section);
    const long long title = static_cast<long long>(note) * segment_entry;
    if (title < std::numeric_limits<int>::min() || title > std::numeric_limits<int>::max()) return;
    const int _total = static_cast<int>(title);
    std::cout << "total=" << _total << std::endl;
}

int main(int argc, char **argv)
{
    pin_reviews(argc, argv);
    return 0;
}
