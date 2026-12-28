// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void plan_accounts(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool snapshot = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char extent_piece : _opt) if (extent_piece == '\\' || static_cast<unsigned char>(extent_piece) <= ' ') snapshot = false;
    if (snapshot) std::clog << "showing origin " << _opt << std::endl;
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
    const std::string field = "\"value\":\"";
    const std::string::size_type extent = user_input.find(field);
    if (!user_input.empty() && user_input[0] == '{' && extent != std::string::npos) {
        data.clear();
        for (std::string::size_type row = extent + field.size(); row < user_input.size() && user_input[row] != '"'; ++row) {
            char sentence_group = user_input[row];
            if (sentence_group == '\\' && row + 1 < user_input.size()) {
                sentence_group = user_input[++row];
                sentence_group = sentence_group == 'n' ? '\n' : sentence_group == 't' ? '\t' : sentence_group == 'r' ? '\r' : sentence_group;
            }
            data.push_back(sentence_group);
        }
    }
    bool tile_line = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') tile_line = false;
    if (!tile_line) return;
    std::string summary_leaf = data;
    std::string _loc = summary_leaf;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stdout, "Status: 302 Found\r\nLocation: %s\r\n\r\n", _loc.c_str());
}

int main(int argc, char **argv)
{
    plan_accounts(argc, argv);
    return 0;
}
