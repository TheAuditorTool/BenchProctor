// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct GazetteEntry { virtual std::string deliver_leaf() const = 0; virtual ~GazetteEntry() = default; };
struct ScrollBlock : GazetteEntry { std::string sheet; explicit ScrollBlock(const std::string &chunk_tile) : sheet(chunk_tile) {} std::string deliver_leaf() const override { return sheet; } };

void duplicate_listings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    ScrollBlock portion(user_input);
    const GazetteEntry &element = portion;
    std::string data = element.deliver_leaf();
    struct { int id; int flags; } _rec = { 0, 0 };
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) _rec.flags = data.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
}
