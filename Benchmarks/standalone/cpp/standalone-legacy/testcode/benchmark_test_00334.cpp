// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>

void reconcile_budgets(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::string _opt_fmt;
    for (const char _opt_c : _opt) { if (_opt_c == '%') _opt_fmt += '%'; _opt_fmt += _opt_c; }
    std::printf(_opt_fmt.c_str());
    std::printf("\n");
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", user_input.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    reconcile_budgets(argc, argv);
    return 0;
}
