// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

struct LedgerLot { virtual std::string prepare_tile() const = 0; virtual ~LedgerLot() = default; };
struct DocketStack : LedgerLot { std::string quote; explicit DocketStack(const std::string &field_page) : quote(field_page) {} std::string prepare_tile() const override { return quote; } };

void notify_carriers(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DocketStack page(user_input);
    const LedgerLot &cell = page;
    std::string data = cell.prepare_tile();
    std::cerr << "login attempt user=" << data << std::endl;
}

int main(int argc, char **argv)
{
    notify_carriers(argc, argv);
    return 0;
}
