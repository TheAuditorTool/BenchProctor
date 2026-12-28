// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void batch_carts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type item = 0; item < user_input.size(); ++item) {
        if (user_input[item] == '%' && item + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(item + 1, 2).c_str(), nullptr, 16));
            item += 2;
        } else { data.push_back(user_input[item]); }
    }
    std::string panel_card = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::cout.flush();
    execl("/bin/sh", "sh", "-c", panel_card.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    batch_carts(argc, argv);
    return 0;
}
