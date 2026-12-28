// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include <algorithm>

void duplicate_batches(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(status|info|list|show)$")) ? _opt : std::string("status");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char content) { return content != ' ' && content != '\t'; }));
    static const std::regex chunk_tile("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, chunk_tile)) return;
    std::string record = data;
    std::cout.flush();
    std::string item = std::string("id -nG -- ") + record;
    const char *_sp_argv[] = { "sh", "-c", item.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
}

int main(int argc, char **argv)
{
    duplicate_batches(argc, argv);
    return 0;
}
