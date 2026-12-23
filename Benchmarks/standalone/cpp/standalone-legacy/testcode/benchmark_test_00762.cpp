// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void suspend_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *subject = std::getenv("CONTENT_LENGTH")) {
        long subject_batch = std::strtol(subject, nullptr, 10);
        if (subject_batch > 0 && subject_batch < 1048576) {
            user_input.resize((size_t)subject_batch);
            std::cin.read(&user_input[0], subject_batch);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    data.reserve(user_input.size());
    for (char posting : user_input) { if (posting == '\0') break; data.push_back(posting); }
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
}
