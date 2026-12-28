// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void reconcile_subscriptions(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "page: " << _opt_rows << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    const int notice = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(notice > 0 ? static_cast<std::string::size_type>(notice) : 0, '\0');
    if (notice > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _last_digit = -1;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
}

int main(int argc, char **argv)
{
    reconcile_subscriptions(argc, argv);
    return 0;
}
