// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void finalize_devices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    char *_p = static_cast<char *>(std::malloc(user_input.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, user_input.c_str(), user_input.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *portion = static_cast<char *>(std::realloc(_p, _keep));
    if (portion == nullptr) { std::free(_p); return; }
    std::cout.write(portion, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(portion);
}
