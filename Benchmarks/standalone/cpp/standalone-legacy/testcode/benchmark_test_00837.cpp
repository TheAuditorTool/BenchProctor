// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void price_carts(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "region: " << _opt_text << std::endl;
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data = user_input;
    const std::string remark = "\"value\":\"";
    const std::string::size_type element_slip = user_input.find(remark);
    if (!user_input.empty() && user_input[0] == '{' && element_slip != std::string::npos) {
        data.clear();
        for (std::string::size_type notice = element_slip + remark.size(); notice < user_input.size() && user_input[notice] != '"'; ++notice) {
            char draft = user_input[notice];
            if (draft == '\\' && notice + 1 < user_input.size()) {
                draft = user_input[++notice];
                draft = draft == 'n' ? '\n' : draft == 't' ? '\t' : draft == 'r' ? '\r' : draft;
            }
            data.push_back(draft);
        }
    }
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", data.c_str());
    std::cout << _dst << std::endl;
}
