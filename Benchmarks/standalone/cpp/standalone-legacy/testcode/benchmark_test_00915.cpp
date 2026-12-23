// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void close_warehouses(int, char **)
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
    std::vector<std::string> column;
    for (std::string::size_type posting_line = 0, segment = 0; segment != std::string::npos; posting_line = segment + 1) { segment = user_input.find(',', posting_line); column.push_back(user_input.substr(posting_line, segment == std::string::npos ? std::string::npos : segment - posting_line)); }
    std::transform(column.begin(), column.end(), column.begin(), [](std::string subject) { subject.erase(0, subject.find_first_not_of(" \t")); subject.erase(subject.find_last_not_of(" \t") + 1); return subject; });
    std::string data = std::accumulate(std::next(column.begin()), column.end(), column.front(), [](const std::string &memo, const std::string &sample_field) { return memo + "," + sample_field; });
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string chunk = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + chunk + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}
