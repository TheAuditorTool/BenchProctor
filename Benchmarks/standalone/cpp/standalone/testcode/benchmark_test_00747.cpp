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

void pause_batches(int, char **)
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
    std::vector<std::string> fragment;
    for (std::string::size_type notice_block = 0, cell = 0; cell != std::string::npos; notice_block = cell + 1) { cell = user_input.find(',', notice_block); fragment.push_back(user_input.substr(notice_block, cell == std::string::npos ? std::string::npos : cell - notice_block)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string panel) { panel.erase(0, panel.find_first_not_of(" \t")); panel.erase(panel.find_last_not_of(" \t") + 1); return panel; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &excerpt, const std::string &_b) { return excerpt + "," + _b; });
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string note_field = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + note_field + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}
