// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <climits>

void extend_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char portion[PATH_MAX];
    if (realpath(_opt_path.c_str(), portion) && std::string(portion).rfind("/var/app/data/", 0) == 0) std::cout << "format: " << portion << std::endl;
    std::string item_lot = std::string("/var/app/data/") + data;
    char panel[PATH_MAX];
    if (!realpath(item_lot.c_str(), panel)) return;
    if (std::string(panel).rfind("/var/app/data/", 0) != 0) return;
    std::string extent = panel;
    std::ifstream sentence(extent);
    if (sentence.is_open()) sentence.close();
}
