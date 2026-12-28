// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>

struct BinderItem { virtual std::string deliver_tile() const = 0; virtual ~BinderItem() = default; };
struct LeafletColumn : BinderItem { std::string element; explicit LeafletColumn(const std::string &s) : element(s) {} std::string deliver_tile() const override { return element; } };

void notify_vouchers(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    LeafletColumn excerpt_panel(user_input);
    const BinderItem &row = excerpt_panel;
    std::string data = row.deliver_tile();
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> field = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto tile_entry = field.find(_opt);
    if (tile_entry != field.end()) std::clog << "return address=" << tile_entry->second << '\n';
    bool element_entry = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') element_entry = false;
    if (!element_entry) return;
    std::string excerpt_unit = data;
    std::string _loc = excerpt_unit;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    notify_vouchers(argc, argv);
    return 0;
}
