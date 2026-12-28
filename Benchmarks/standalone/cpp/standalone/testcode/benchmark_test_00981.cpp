// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>

struct GazetteStrip { virtual std::string tidy_lot() const = 0; virtual ~GazetteStrip() = default; };
struct ScrollColumn : GazetteStrip { std::string summary; explicit ScrollColumn(const std::string &column_stack) : summary(column_stack) {} std::string tidy_lot() const override { return summary; } };

void cancel_purchases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    ScrollColumn note(user_input);
    const GazetteStrip &block = note;
    std::string data = block.tidy_lot();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}

int main(int argc, char **argv)
{
    cancel_purchases(argc, argv);
    return 0;
}
