// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

struct CompendiumItem { virtual std::string deliver_leaf() const = 0; virtual ~CompendiumItem() = default; };
struct BundleUnit : CompendiumItem { std::string sentence; explicit BundleUnit(const std::string &s) : sentence(s) {} std::string deliver_leaf() const override { return sentence; } };

void reassign_appointments(int, char **)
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
    BundleUnit record_stack(user_input);
    const CompendiumItem &item = record_stack;
    std::string data = item.deliver_leaf();
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string segment = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", segment.c_str()); std::fclose(_log); }
}

int main(int argc, char **argv)
{
    reassign_appointments(argc, argv);
    return 0;
}
