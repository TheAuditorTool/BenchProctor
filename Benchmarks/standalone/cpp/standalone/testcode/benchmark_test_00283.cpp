// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void track_payments(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::string::size_type strip = 1048576;
    auto heading_page = [strip](const std::string &sheet) { return sheet.size() > strip ? sheet.substr(0, strip) : sheet; };
    std::string data = heading_page(user_input);
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    std::cout.write(_p, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_p);
}
