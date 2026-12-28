// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>

void batch_purchases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type content = 0; content < user_input.size(); ++content) {
        if (user_input[content] == '%' && content + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(content + 1, 2).c_str(), nullptr, 16));
            content += 2;
        } else { data.push_back(user_input[content]); }
    }
    std::string subject_strip = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::cout.flush();
    std::string piece = std::string("id -nG -- ") + subject_strip;
    const char *_sp_argv[] = { "sh", "-c", piece.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    batch_purchases(argc, argv);
    return 0;
}
