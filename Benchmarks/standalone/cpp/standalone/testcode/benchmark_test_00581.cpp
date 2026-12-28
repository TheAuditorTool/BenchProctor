// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

struct GazetteItem { virtual std::string tidy_field() const = 0; virtual ~GazetteItem() = default; };
struct CompendiumSlip : GazetteItem { std::string chunk; explicit CompendiumSlip(const std::string &s) : chunk(s) {} std::string tidy_field() const override { return chunk; } };

void create_products(int, char **)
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
    CompendiumSlip notice_item(user_input);
    const GazetteItem &portion = notice_item;
    std::string data = portion.tidy_field();
    static const std::regex sentence("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string item = std::regex_replace(data.substr(0, 1024), sentence, std::string("****"));
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", item.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    create_products(argc, argv);
    return 0;
}
