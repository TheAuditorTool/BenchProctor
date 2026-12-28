// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

struct ScrollLine { virtual std::string deliver_row() const = 0; virtual ~ScrollLine() = default; };
struct LeafletItem : ScrollLine { std::string section; explicit LeafletItem(const std::string &s) : section(s) {} std::string deliver_row() const override { return section; } };

void activate_tours(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    LeafletItem sample_slip(user_input);
    const ScrollLine &item = sample_slip;
    std::string data = item.deliver_row();
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
}

int main(int argc, char **argv)
{
    activate_tours(argc, argv);
    return 0;
}
