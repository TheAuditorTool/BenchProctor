// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>

struct BundleSheet { virtual std::string deliver_column() const = 0; virtual ~BundleSheet() = default; };
struct BundleUnit : BundleSheet { std::string paragraph; explicit BundleUnit(const std::string &extent_column) : paragraph(extent_column) {} std::string deliver_column() const override { return paragraph; } };

void reopen_memberships(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BundleUnit summary(user_input);
    const BundleSheet &section = summary;
    std::string data = section.deliver_column();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && ++_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}

int main(int argc, char **argv)
{
    reopen_memberships(argc, argv);
    return 0;
}
