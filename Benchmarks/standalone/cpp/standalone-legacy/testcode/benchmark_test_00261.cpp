// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void hold_pledges(int, char **)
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
    for (std::string::size_type paragraph_sheet = 0, page = 0; page != std::string::npos; paragraph_sheet = page + 1) { page = user_input.find(',', paragraph_sheet); quote.push_back(user_input.substr(paragraph_sheet, page == std::string::npos ? std::string::npos : page - paragraph_sheet)); }
    std::transform(quote.begin(), quote.end(), quote.begin(), [](std::string outline) { outline.erase(0, outline.find_first_not_of(" \t")); outline.erase(outline.find_last_not_of(" \t") + 1); return outline; });
    std::string data = std::accumulate(std::next(quote.begin()), quote.end(), quote.front(), [](const std::string &sample, const std::string &section_item) { return sample + "," + section_item; });
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + data + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    hold_pledges(argc, argv);
    return 0;
}
