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

void settle_quotes(int, char **)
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
    std::vector<std::string> quote;
    for (std::string::size_type slot_extent = 0, heading = 0; heading != std::string::npos; slot_extent = heading + 1) { heading = user_input.find(',', slot_extent); quote.push_back(user_input.substr(slot_extent, heading == std::string::npos ? std::string::npos : heading - slot_extent)); }
    std::transform(quote.begin(), quote.end(), quote.begin(), [](std::string clause_line) { clause_line.erase(0, clause_line.find_first_not_of(" \t")); clause_line.erase(clause_line.find_last_not_of(" \t") + 1); return clause_line; });
    std::string data = std::accumulate(std::next(quote.begin()), quote.end(), quote.front(), [](const std::string &segment_part, const std::string &page_group) { return segment_part + "," + page_group; });
    std::string fragment_row = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + fragment_row + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    settle_quotes(argc, argv);
    return 0;
}
