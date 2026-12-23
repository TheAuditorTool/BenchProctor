// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <memory>
#include <map>

void duplicate_packages(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::unique_ptr<char[]> _opt_owner(_opt_copy);
    _opt_copy = nullptr;
    std::cout << "showing view " << _opt_owner.get() << std::endl;
    std::string user_input;
    if (const char *row = std::getenv("CONTENT_LENGTH")) {
        long portion_batch = std::strtol(row, nullptr, 10);
        if (portion_batch > 0 && portion_batch < 1048576) {
            user_input.resize((size_t)portion_batch);
            std::cin.read(&user_input[0], portion_batch);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::map<std::string, std::string> card = {{"value", user_input}};
    const auto posting = card.find("value");
    std::string data = posting != card.end() ? posting->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    std::cout << _p << std::endl;
}
