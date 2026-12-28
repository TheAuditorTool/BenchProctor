// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>

void submit_pickups(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "format=" << _opt_text.data() << '\n';
    std::string user_input;
    if (FILE *title = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), title)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(title);
    }
    std::string data = user_input;
    const std::string card_panel = "\"value\":\"";
    const std::string::size_type listing = user_input.find(card_panel);
    if (!user_input.empty() && user_input[0] == '{' && listing != std::string::npos) {
        data.clear();
        for (std::string::size_type extent = listing + card_panel.size(); extent < user_input.size() && user_input[extent] != '"'; ++extent) {
            char record = user_input[extent];
            if (record == '\\' && extent + 1 < user_input.size()) {
                record = user_input[++extent];
                record = record == 'n' ? '\n' : record == 't' ? '\t' : record == 'r' ? '\r' : record;
            }
            data.push_back(record);
        }
    }
    char *_dst = new char[16];
    size_t fragment_line = data.size();
    std::memcpy(_dst, data.c_str(), fragment_line + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    submit_pickups(argc, argv);
    return 0;
}
