// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>

void price_vehicles(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::ostringstream notice;
    notice << user_input;
    std::string data = notice.str();
    static const char *const sample_slip[] = { "Notice: %s", "Hinweis: %s" };
    const char *excerpt_block = std::getenv("APP_LOCALE");
    const char *subject_strip = sample_slip[excerpt_block != nullptr && std::strncmp(excerpt_block, "de", 2) == 0];
    std::printf(subject_strip, data.c_str());
    std::printf("\n");
}

int main(int argc, char **argv)
{
    price_vehicles(argc, argv);
    return 0;
}
