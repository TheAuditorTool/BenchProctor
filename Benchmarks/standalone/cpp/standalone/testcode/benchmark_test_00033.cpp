// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void estimate_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::string::size_type content = 1048576;
    auto sheet_strip = [content](const std::string &block) { return block.size() > content ? block.substr(0, content) : block; };
    std::string data = sheet_strip(user_input);
    char _dst[16];
    size_t sheet = data.size();
    if (sheet >= sizeof(_dst)) sheet = sizeof(_dst) - 1;
    std::memcpy(_dst, data.c_str(), sheet);
    _dst[sheet] = '\0';
    std::cout << _dst << std::endl;
}
