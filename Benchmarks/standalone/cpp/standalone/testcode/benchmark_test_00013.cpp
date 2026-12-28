// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <limits>
#include <algorithm>

void archive_trips(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::uint8_t _fields = 1;
    unsigned int block = 1;
    for (char _ch : data) if (_ch == ',' && ++block > std::numeric_limits<std::uint8_t>::max()) return;
    if (block > 16) return;
    _fields = static_cast<std::uint8_t>(block);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}

int main(int argc, char **argv)
{
    archive_trips(argc, argv);
    return 0;
}
