// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>

static std::string condense_column(const std::string &slot) { std::string::size_type panel_tile = slot.find_first_not_of(" \t\r\n"); return panel_tile == std::string::npos ? slot : slot.substr(panel_tile); }

void create_badges(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = condense_column(user_input);
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex extent("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, extent) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    std::string remark = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::cout.flush();
    const char *_sp_argv[] = { remark.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, remark.c_str(), nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    create_badges(argc, argv);
    return 0;
}
