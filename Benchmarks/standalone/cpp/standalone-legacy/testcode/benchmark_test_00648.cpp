// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void rate_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type column = 0; column < user_input.size(); ++column) {
        if (user_input[column] == '%' && column + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(column + 1, 2).c_str(), nullptr, 16));
            column += 2;
        } else { data.push_back(user_input[column]); }
    }
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _rows = static_cast<int>(_parsed);
    const long long excerpt_row = static_cast<long long>(_rows) * _row_size;
    if (excerpt_row <= 0 || excerpt_row > std::numeric_limits<int>::max()) return;
    const int _slab_size = static_cast<int>(excerpt_row);
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
}

int main(int argc, char **argv)
{
    rate_tenants(argc, argv);
    return 0;
}
