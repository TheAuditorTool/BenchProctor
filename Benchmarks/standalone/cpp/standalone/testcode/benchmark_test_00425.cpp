// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

struct LeafletTile { virtual std::string deliver_part() const = 0; virtual ~LeafletTile() = default; };
struct ScrollStack : LeafletTile { std::string phrase; explicit ScrollStack(const std::string &s) : phrase(s) {} std::string deliver_part() const override { return phrase; } };

void tally_trips(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    ScrollStack detail_group(user_input);
    const LeafletTile &record = detail_group;
    std::string data = record.deliver_part();
    char _name[16] = "";
    if (data.size() < sizeof(_name) && std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
}

int main(int argc, char **argv)
{
    tally_trips(argc, argv);
    return 0;
}
