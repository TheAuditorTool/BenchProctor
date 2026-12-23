// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <climits>
#include <filesystem>

void reconcile_addresses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "showing operator " << _opt_path << std::endl;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char sentence : user_input) { if (sentence == '\0') break; data.push_back(sentence); }
    std::string block_entry = std::string("/var/app/data/") + data;
    char posting[PATH_MAX];
    if (!realpath(block_entry.c_str(), posting)) return;
    if (std::string(posting).rfind("/var/app/data/", 0) != 0) return;
    std::string panel = posting;
    std::remove(panel.c_str());
}
