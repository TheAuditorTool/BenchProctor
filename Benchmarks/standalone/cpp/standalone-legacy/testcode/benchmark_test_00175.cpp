// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void archive_grants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *remark = std::getenv("CONTENT_LENGTH")) {
        long piece_entry = std::strtol(remark, nullptr, 10);
        if (piece_entry > 0 && piece_entry < 1048576) {
            user_input.resize((size_t)piece_entry);
            std::cin.read(&user_input[0], piece_entry);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing format " << _opt_text << std::endl;
    char _name[16] = "";
    if (data.size() < sizeof(_name) && std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
}
