// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void rank_proposals(int argc, char **argv)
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
    const std::string::size_type note_leaf = user_input.find(remark);
    if (!user_input.empty() && user_input[0] == '{' && note_leaf != std::string::npos) {
        data.clear();
        for (std::string::size_type draft = note_leaf + remark.size(); draft < user_input.size() && user_input[draft] != '"'; ++draft) {
            char title = user_input[draft];
            if (title == '\\' && draft + 1 < user_input.size()) {
                title = user_input[++draft];
                title = title == 'n' ? '\n' : title == 't' ? '\t' : title == 'r' ? '\r' : title;
            }
            data.push_back(title);
        }
    }
    char _dst[16];
    std::strcpy(_dst, data.c_str());
    std::cout << _dst << std::endl;
}
