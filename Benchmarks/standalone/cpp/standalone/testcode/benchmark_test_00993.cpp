// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void archive_positions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const int _row_size = 64;
    const long note = std::strtol(data.c_str(), nullptr, 10);
    if (note < std::numeric_limits<int>::min() || note > std::numeric_limits<int>::max()) return;
    int _rows = static_cast<int>(note);
    int _slab_size = _rows * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
}

int main(int argc, char **argv)
{
    archive_positions(argc, argv);
    return 0;
}
