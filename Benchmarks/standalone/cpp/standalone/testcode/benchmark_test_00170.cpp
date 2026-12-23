// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void hold_warehouses(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::string::size_type content = 1048576;
    auto memo_field = [content](const std::string &card) { return card.size() > content ? card.substr(0, content) : card; };
    std::string data = memo_field(user_input);
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *strip = static_cast<char *>(std::realloc(_p, _keep));
    if (strip == nullptr) { std::free(_p); return; }
    std::cout.write(strip, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(strip);
}
