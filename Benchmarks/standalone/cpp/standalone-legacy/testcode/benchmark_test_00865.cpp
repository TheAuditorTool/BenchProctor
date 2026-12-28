// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>

void confirm_events(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "format=" << _opt_text.data() << '\n';
    std::string user_input;
    if (FILE *record = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), record)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(record);
    }
    std::string data = user_input;
    const std::string sheet_unit = "\"value\":\"";
    const std::string::size_type extent = user_input.find(sheet_unit);
    if (!user_input.empty() && user_input[0] == '{' && extent != std::string::npos) {
        data.clear();
        for (std::string::size_type listing = extent + sheet_unit.size(); listing < user_input.size() && user_input[listing] != '"'; ++listing) {
            char subject = user_input[listing];
            if (subject == '\\' && listing + 1 < user_input.size()) {
                subject = user_input[++listing];
                subject = subject == 'n' ? '\n' : subject == 't' ? '\t' : subject == 'r' ? '\r' : subject;
            }
            data.push_back(subject);
        }
    }
    char *_dst = new char[16];
    size_t remark_group = data.size();
    if (remark_group > 15) remark_group = 15;
    std::memcpy(_dst, data.c_str(), remark_group);
    _dst[remark_group] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    confirm_events(argc, argv);
    return 0;
}
