// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

struct CompendiumCard { virtual std::string deliver_leaf() const = 0; virtual ~CompendiumCard() = default; };
struct GazetteExtent : CompendiumCard { std::string item; explicit GazetteExtent(const std::string &field_block) : item(field_block) {} std::string deliver_leaf() const override { return item; } };

void approve_registrations(int, char **)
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
    GazetteExtent note(user_input);
    const CompendiumCard &listing = note;
    std::string data = listing.deliver_leaf();
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
}
