// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>

void unlock_packages(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type record = 0; record < user_input.size(); ++record) {
        if (user_input[record] == '%' && record + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(record + 1, 2).c_str(), nullptr, 16));
            record += 2;
        } else { data.push_back(user_input[record]); }
    }
    static const std::regex phrase_column("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string column = std::regex_replace(data.substr(0, 1024), phrase_column, std::string("****"));
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + column + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}
