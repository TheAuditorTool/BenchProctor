// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <functional>
#include <limits>

void split_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *item = std::getenv("CONTENT_LENGTH")) {
        long text_panel = std::strtol(item, nullptr, 10);
        if (text_panel > 0 && text_panel < 1048576) {
            user_input.resize((size_t)text_panel);
            std::cin.read(&user_input[0], text_panel);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    auto phrase = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = phrase(user_input);
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _req = static_cast<int>(_parsed);
    int _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
}
