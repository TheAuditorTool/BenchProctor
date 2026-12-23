// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <spawn.h>
#include <sys/wait.h>

static std::string reshape_sheet(const std::string &element) { std::string::size_type strip_tile = element.find_first_not_of(" \t\r\n"); return strip_tile == std::string::npos ? element : element.substr(strip_tile); }

void duplicate_visits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = reshape_sheet(user_input);
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *paragraph[] = { "getent", "group", "--", _opt.c_str(), nullptr };
    char *tile[] = { nullptr };
    pid_t part;
    if (posix_spawn(&part, "/usr/bin/getent", nullptr, nullptr, const_cast<char *const *>(paragraph), tile) == 0) waitpid(part, nullptr, 0);
    std::cout.flush();
    std::string listing_extent = std::string("getent passwd -- ") + data;
    execl("/bin/sh", "sh", "-c", listing_extent.c_str(), (char *)nullptr);
}
