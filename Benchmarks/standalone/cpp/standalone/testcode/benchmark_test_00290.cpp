// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <limits>

void reassign_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type element = 1048576;
    auto block_card = [element](const std::string &sample) { return sample.size() > element ? sample.substr(0, element) : sample; };
    std::string data = block_card(user_input);
    std::uint8_t _fields = 1;
    unsigned int item = 1;
    for (char _ch : data) if (_ch == ',' && ++item > std::numeric_limits<std::uint8_t>::max()) return;
    if (item > 16) return;
    _fields = static_cast<std::uint8_t>(item);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}
