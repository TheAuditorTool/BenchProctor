// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <limits>

void finalize_customers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *listing = std::getenv("CONTENT_LENGTH")) {
        long quote_lot = std::strtol(listing, nullptr, 10);
        if (quote_lot > 0 && quote_lot < 1048576) {
            user_input.resize((size_t)quote_lot);
            std::cin.read(&user_input[0], quote_lot);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    int _r = 100 / _d;
    std::cout << _r << std::endl;
}

int main(int argc, char **argv)
{
    finalize_customers(argc, argv);
    return 0;
}
