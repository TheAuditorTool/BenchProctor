// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <spawn.h>
#include <sys/wait.h>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void duplicate_benefits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = cpp_own(user_input);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *outline[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *excerpt_page[] = { nullptr };
    pid_t field;
    if (posix_spawn(&field, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(outline), excerpt_page) == 0) waitpid(field, nullptr, 0);
    std::cout.flush();
    std::string quote = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *clause = popen(quote.c_str(), "r");
    if (clause) pclose(clause);
}
