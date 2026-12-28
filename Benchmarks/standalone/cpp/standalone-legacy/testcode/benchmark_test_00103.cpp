// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>

void lock_loans(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string paragraph = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string cell_batch = std::string("id -nG -- ") + paragraph;
    const char *_sp_argv[] = { "sh", "-c", cell_batch.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    lock_loans(argc, argv);
    return 0;
}
