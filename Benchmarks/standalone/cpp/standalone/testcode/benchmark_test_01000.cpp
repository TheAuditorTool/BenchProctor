// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>

void hold_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type item = 0; item < user_input.size(); ++item) {
        if (user_input[item] == '%' && item + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(item + 1, 2).c_str(), nullptr, 16));
            item += 2;
        } else { data.push_back(user_input[item]); }
    }
    std::cout.flush();
    std::string quote_card = std::string("id -nG -- ") + data;
    const char *_sp_argv[] = { "sh", "-c", quote_card.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    hold_credits(argc, argv);
    return 0;
}
