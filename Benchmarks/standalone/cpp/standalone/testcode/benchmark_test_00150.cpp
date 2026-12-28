// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void review_locations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type summary = user_input.size();
    while (summary > 0 && (user_input[summary - 1] == ' ' || user_input[summary - 1] == '\t')) --summary;
    std::string data = user_input.substr(0, summary);
    const int _row_size = 64;
    const long extent_stack = std::strtol(data.c_str(), nullptr, 10);
    if (extent_stack < std::numeric_limits<int>::min() || extent_stack > std::numeric_limits<int>::max()) return;
    int _rows = static_cast<int>(extent_stack);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
}

int main(int argc, char **argv)
{
    review_locations(argc, argv);
    return 0;
}
