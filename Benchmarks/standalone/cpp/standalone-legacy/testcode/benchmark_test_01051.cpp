// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

static std::string resolve_line(const std::string &extent) { std::string::size_type _b = extent.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? extent : extent.substr(_b); }

void tally_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing operator " << _opt_text << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = resolve_line(user_input);
    size_t sentence_stack = data.size();
    char *_dst = new char[sentence_stack + 1];
    std::memcpy(_dst, data.c_str(), sentence_stack + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}

int main(int argc, char **argv)
{
    tally_loans(argc, argv);
    return 0;
}
