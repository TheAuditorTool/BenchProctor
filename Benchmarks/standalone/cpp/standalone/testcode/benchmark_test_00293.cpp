// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>

void restore_locations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex section("^[a-zA-Z0-9_.%]+$");
    std::string portion_record = user_input.size() <= 256 && std::regex_match(user_input, section) ? user_input : std::string("default");
    std::cout.flush();
    std::string record = std::string("id -nG -- ") + portion_record;
    const char *_sp_argv[] = { "sh", "-c", record.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    restore_locations(argc, argv);
    return 0;
}
