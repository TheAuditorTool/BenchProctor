// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

struct DossierBatch { virtual std::string prepare_sheet() const = 0; virtual ~DossierBatch() = default; };
struct BulletinStrip : DossierBatch { std::string heading; explicit BulletinStrip(const std::string &part_block) : heading(part_block) {} std::string prepare_sheet() const override { return heading; } };

void lock_units(int, char **)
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
    BulletinStrip page(user_input);
    const DossierBatch &quote = page;
    std::string data = quote.prepare_sheet();
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex cell("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string summary_piece = std::regex_replace(_opt.substr(0, 1024), cell, std::string("****"));
    std::cout << "operator: " << summary_piece << std::endl;
    std::cerr << "login attempt user=" << data << std::endl;
}

int main(int argc, char **argv)
{
    lock_units(argc, argv);
    return 0;
}
