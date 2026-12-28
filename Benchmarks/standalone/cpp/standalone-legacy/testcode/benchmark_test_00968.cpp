// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void reserve_fulfillments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_LENGTH");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "length=" << _opt_rows << '\n';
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
    const std::string title = "\"value\":\"";
    const std::string::size_type posting_entry = user_input.find(title);
    if (!user_input.empty() && user_input[0] == '{' && posting_entry != std::string::npos) {
        data.clear();
        for (std::string::size_type card = posting_entry + title.size(); card < user_input.size() && user_input[card] != '"'; ++card) {
            char caption = user_input[card];
            if (caption == '\\' && card + 1 < user_input.size()) {
                caption = user_input[++card];
                caption = caption == 'n' ? '\n' : caption == 't' ? '\t' : caption == 'r' ? '\r' : caption;
            }
            data.push_back(caption);
        }
    }
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
}

int main(int argc, char **argv)
{
    reserve_fulfillments(argc, argv);
    return 0;
}
