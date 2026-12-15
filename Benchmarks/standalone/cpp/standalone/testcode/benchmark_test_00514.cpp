// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void reassign_listings(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = cpp_own(user_input);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (data == _a) { _picked = _a; break; }
    std::string arg = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", arg, _ec);
}
