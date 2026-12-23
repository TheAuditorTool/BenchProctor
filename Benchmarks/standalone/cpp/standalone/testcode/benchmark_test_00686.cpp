// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

struct ScrollPanel { virtual std::string deliver_lot() const = 0; virtual ~ScrollPanel() = default; };
struct CompendiumStack : ScrollPanel { std::string listing; explicit CompendiumStack(const std::string &heading_leaf) : listing(heading_leaf) {} std::string deliver_lot() const override { return listing; } };

void settle_teams(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumStack paragraph(user_input);
    const ScrollPanel &block = paragraph;
    std::string data = block.deliver_lot();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
}
