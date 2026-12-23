// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>

void pin_itineraries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned char section[16];
    int card_batch = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (card_batch < 0) return;
    ssize_t outline = read(card_batch, section, sizeof(section));
    close(card_batch);
    if (outline != static_cast<ssize_t>(sizeof(section))) return;
    char extent[33];
    for (int posting = 0; posting < 16; ++posting) std::snprintf(extent + 2 * posting, 3, "%02x", section[posting]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << extent << std::endl;
}
