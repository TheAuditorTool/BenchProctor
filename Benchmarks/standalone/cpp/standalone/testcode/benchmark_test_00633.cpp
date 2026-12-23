// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct LeafletPage { virtual std::string deliver_card() const = 0; virtual ~LeafletPage() = default; };
struct LeafletLeaf : LeafletPage { std::string row; explicit LeafletLeaf(const std::string &block_group) : row(block_group) {} std::string deliver_card() const override { return row; } };

void reschedule_customers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LeafletLeaf portion(user_input);
    const LeafletPage &element = portion;
    std::string data = element.deliver_card();
    struct { int id; int flags; } _rec;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) _rec.flags = data.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
}
