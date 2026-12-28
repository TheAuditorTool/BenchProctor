// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>

struct GazetteStrip { virtual std::string deliver_sheet() const = 0; virtual ~GazetteStrip() = default; };
struct BundleEntry : GazetteStrip { std::string row; explicit BundleEntry(const std::string &s) : row(s) {} std::string deliver_sheet() const override { return row; } };

void close_wishlists(int, char **)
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
    BundleEntry subject_item(user_input);
    const GazetteStrip &panel = subject_item;
    std::string data = panel.deliver_sheet();
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> field = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto extent = field.find(_opt);
    if (extent != field.end()) std::clog << "return address=" << extent->second << '\n';
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    close_wishlists(argc, argv);
    return 0;
}
