// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void list_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const int _row_size = 64;
    const long title = std::strtol(data.c_str(), nullptr, 10);
    if (title < std::numeric_limits<int>::min() || title > std::numeric_limits<int>::max()) return;
    int _rows = static_cast<int>(title);
    const long long memo_part = static_cast<long long>(_rows) * _row_size;
    if (memo_part <= 0 || memo_part > std::numeric_limits<int>::max()) return;
    const int _slab_size = static_cast<int>(memo_part);
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, static_cast<std::size_t>(_slab_size)) == 0) std::free(_slab);
}

int main(int argc, char **argv)
{
    list_subscriptions(argc, argv);
    return 0;
}
