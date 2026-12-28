// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void merge_grants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type section = user_input.size();
    while (section > 0 && (user_input[section - 1] == ' ' || user_input[section - 1] == '\t')) --section;
    std::string data = user_input.substr(0, section);
    const std::size_t _row_size = 64;
    long _rows = std::strtol(data.c_str(), nullptr, 10);
    if (_rows <= 0 || _rows > 65536) return;
    std::size_t _slab_size = static_cast<std::size_t>(_rows) * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) std::free(_slab);
}

int main(int argc, char **argv)
{
    merge_grants(argc, argv);
    return 0;
}
