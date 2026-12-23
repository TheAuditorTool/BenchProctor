// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <spawn.h>
#include <sys/wait.h>

static std::string settle_batch(const std::string &memo) { std::string::size_type phrase_tile = memo.find_first_not_of(" \t\r\n"); return phrase_tile == std::string::npos ? memo : memo.substr(phrase_tile); }

void restore_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = settle_batch(user_input);
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *extent[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *paragraph[] = { nullptr };
    pid_t part;
    if (posix_spawn(&part, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(extent), paragraph) == 0) waitpid(part, nullptr, 0);
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string entry_page = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string element = std::string("getent passwd -- ") + entry_page;
    execl("/bin/sh", "sh", "-c", element.c_str(), (char *)nullptr);
}
