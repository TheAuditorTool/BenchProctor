// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>

struct GazetteField { virtual std::string deliver_tile() const = 0; virtual ~GazetteField() = default; };
struct CompendiumEntry : GazetteField { std::string content; explicit CompendiumEntry(const std::string &clause_sheet) : content(clause_sheet) {} std::string deliver_tile() const override { return content; } };

void publish_trainings(int, char **)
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
    CompendiumEntry field(user_input);
    const GazetteField &extent = field;
    std::string data = extent.deliver_tile();
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) return;
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
}

int main(int argc, char **argv)
{
    publish_trainings(argc, argv);
    return 0;
}
