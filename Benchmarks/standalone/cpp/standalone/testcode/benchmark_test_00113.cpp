// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>

void resume_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex outline("^[a-zA-Z0-9_.%]+$");
    const std::string clause_item = _opt.size() <= 256 && std::regex_match(_opt, outline) ? _opt : std::string("default");
    std::cout << "operator: " << clause_item << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::cout.flush();
    std::string fragment = std::string("id -nG -- ") + user_input;
    const char *_sp_argv[] = { "sh", "-c", fragment.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}
