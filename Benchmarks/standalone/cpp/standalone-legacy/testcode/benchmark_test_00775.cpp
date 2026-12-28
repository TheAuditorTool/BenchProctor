// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <algorithm>

void tally_shipments(int, char **)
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
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _audit = open("/var/log/app/audit.log", O_WRONLY | O_APPEND | O_CREAT, 0640);
    if (_audit >= 0) {
        std::string _entry = std::string("login attempt user=") + data + "\n";
        if (write(_audit, _entry.data(), _entry.size()) < 0) std::perror("audit log");
        close(_audit);
    }
}

int main(int argc, char **argv)
{
    tally_shipments(argc, argv);
    return 0;
}
