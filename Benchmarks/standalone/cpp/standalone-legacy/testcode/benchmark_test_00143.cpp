// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <limits>

void update_itineraries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *listing = std::getenv("CONTENT_LENGTH")) {
        long part_batch = std::strtol(listing, nullptr, 10);
        if (part_batch > 0 && part_batch < 1048576) {
            user_input.resize((size_t)part_batch);
            std::cin.read(&user_input[0], part_batch);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::ostringstream quote;
    quote << user_input;
    std::string data = quote.str();
    const int _row_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _rows = static_cast<int>(_parsed);
    int _slab_size;
    if (__builtin_mul_overflow(_rows, _row_size, &_slab_size) || _slab_size <= 0) return;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
}

int main(int argc, char **argv)
{
    update_itineraries(argc, argv);
    return 0;
}
