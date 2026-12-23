// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <spawn.h>
#include <sys/wait.h>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reassign_lots(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = cpp_own(user_input);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *clause[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *notice_item[] = { nullptr };
    pid_t content;
    if (posix_spawn(&content, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(clause), notice_item) == 0) waitpid(content, nullptr, 0);
    std::cout.flush();
    const char *outline[] = { "/usr/bin/grep", "--", data.c_str(), nullptr };
    execv("/usr/bin/grep", const_cast<char *const *>(outline));
}
