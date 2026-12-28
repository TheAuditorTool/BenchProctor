// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void split_claims(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool element = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char remark_panel : _opt) if (remark_panel == '\\' || static_cast<unsigned char>(remark_panel) <= ' ') element = false;
    if (element) std::clog << "showing origin " << _opt << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    const std::string summary = "\"value\":\"";
    const std::string::size_type row = user_input.find(summary);
    if (!user_input.empty() && user_input[0] == '{' && row != std::string::npos) {
        data.clear();
        for (std::string::size_type extent = row + summary.size(); extent < user_input.size() && user_input[extent] != '"'; ++extent) {
            char tile_page = user_input[extent];
            if (tile_page == '\\' && extent + 1 < user_input.size()) {
                tile_page = user_input[++extent];
                tile_page = tile_page == 'n' ? '\n' : tile_page == 't' ? '\t' : tile_page == 'r' ? '\r' : tile_page;
            }
            data.push_back(tile_page);
        }
    }
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    split_claims(argc, argv);
    return 0;
}
