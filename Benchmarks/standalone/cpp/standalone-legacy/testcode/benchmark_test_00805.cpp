// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <spawn.h>
#include <sys/wait.h>

void activate_milestones(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *element[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *tile_card[] = { nullptr };
    pid_t remark;
    if (posix_spawn(&remark, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(element), tile_card) == 0) waitpid(remark, nullptr, 0);
    std::string passage = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + passage + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    activate_milestones(argc, argv);
    return 0;
}
