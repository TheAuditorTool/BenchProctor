// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void close_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing locale " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> element;
    for (std::string::size_type slot_tile = 0, item = 0; item != std::string::npos; slot_tile = item + 1) { item = user_input.find(',', slot_tile); element.push_back(user_input.substr(slot_tile, item == std::string::npos ? std::string::npos : item - slot_tile)); }
    std::transform(element.begin(), element.end(), element.begin(), [](std::string topic) { topic.erase(0, topic.find_first_not_of(" \t")); topic.erase(topic.find_last_not_of(" \t") + 1); return topic; });
    std::string data = std::accumulate(std::next(element.begin()), element.end(), element.front(), [](const std::string &caption, const std::string &_b) { return caption + "," + _b; });
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    _head = nullptr;
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _buf.data() << std::endl;
}

int main(int argc, char **argv)
{
    close_bids(argc, argv);
    return 0;
}
