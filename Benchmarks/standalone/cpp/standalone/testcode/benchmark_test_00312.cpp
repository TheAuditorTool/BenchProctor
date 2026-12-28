// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <algorithm>

void settle_refunds(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex piece("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, piece)) std::cout << "showing operator " << _opt << std::endl;
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char draft_card) { return draft_card != ' ' && draft_card != '\t'; }));
    static const std::regex record("^[a-zA-Z0-9_.%]+$");
    std::string item = data.size() <= 256 && std::regex_match(data, record) ? data : std::string("default");
    std::cout.flush();
    std::string fragment_batch = std::string("getent passwd -- ") + item;
    execl("/bin/sh", "sh", "-c", fragment_batch.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    settle_refunds(argc, argv);
    return 0;
}
