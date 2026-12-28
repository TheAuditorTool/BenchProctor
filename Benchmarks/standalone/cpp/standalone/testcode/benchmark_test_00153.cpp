// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <algorithm>

void reassign_terms(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(info|warn|error|debug)$")) ? _opt : std::string("info");
    std::cout << "sort order: " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex portion("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string card_unit = std::regex_replace(data.substr(0, 1024), portion, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + card_unit + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    reassign_terms(argc, argv);
    return 0;
}
