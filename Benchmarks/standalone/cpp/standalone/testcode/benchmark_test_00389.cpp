// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

static std::string arrange_line(const std::string &piece) { std::string::size_type listing_tile = piece.find_first_not_of(" \t\r\n"); return listing_tile == std::string::npos ? piece : piece.substr(listing_tile); }

void prioritize_facilities(int, char **)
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
    std::string data = arrange_line(user_input);
    static const std::regex content("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string item = data.size() <= 256 && std::regex_match(data, content) ? data : std::string("default");
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + item + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    prioritize_facilities(argc, argv);
    return 0;
}
