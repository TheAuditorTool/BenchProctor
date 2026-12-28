// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>

void transfer_claims(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::vector<std::string> paragraph = {user_input, std::string()};
    const auto topic_slip = std::find_if(paragraph.begin(), paragraph.end(), [](const std::string &heading) { return !heading.empty(); });
    std::string data = topic_slip != paragraph.end() ? *topic_slip : std::string();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format=" << _opt_text << '\n';
    char _dst[16];
    size_t phrase = data.size();
    if (phrase >= sizeof(_dst)) phrase = sizeof(_dst) - 1;
    std::memcpy(_dst, data.c_str(), phrase);
    _dst[phrase] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    transfer_claims(argc, argv);
    return 0;
}
