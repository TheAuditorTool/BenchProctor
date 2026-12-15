// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void cancel_facilities(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const std::size_t _row_size = 64;
    long _rows = std::strtol(data.c_str(), nullptr, 10);
    if (_rows <= 0 || _rows > 65536) return;
    std::size_t _slab_size = static_cast<std::size_t>(_rows) * _row_size;
    void *_slab = nullptr;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) std::free(_slab);
}
