// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>

void list_coupons(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int excerpt = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(excerpt > 0 ? static_cast<std::string::size_type>(excerpt) : 0, '\0');
    if (excerpt > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex text_page("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string fragment = std::regex_replace(data.substr(0, 1024), text_page, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + fragment + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}
