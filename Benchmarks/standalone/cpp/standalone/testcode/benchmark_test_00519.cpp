// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

struct BinderEntry { virtual std::string deliver_lot() const = 0; virtual ~BinderEntry() = default; };
struct LeafletBlock : BinderEntry { std::string block; explicit LeafletBlock(const std::string &snapshot_strip) : block(snapshot_strip) {} std::string deliver_lot() const override { return block; } };

void settle_warranties(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LeafletBlock entry(user_input);
    const BinderEntry &outline = entry;
    std::string data = outline.deliver_lot();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) _span = sizeof(_buf);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
}
