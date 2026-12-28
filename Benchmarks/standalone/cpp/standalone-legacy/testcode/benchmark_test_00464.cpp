// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <algorithm>

void confirm_articles(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex paragraph("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, paragraph)) std::cout << "client=" << _opt << '\n';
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
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char fragment_row) { return fragment_row != ' ' && fragment_row != '\t'; }));
    static const std::regex extent("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, extent)) return;
    std::string title_slip = data;
    std::cout.flush();
    std::string outline_extent = std::string("grep -- ") + title_slip + " /var/log/app.log";
    FILE *excerpt_card = popen(outline_extent.c_str(), "r");
    if (excerpt_card) pclose(excerpt_card);
}

int main(int argc, char **argv)
{
    confirm_articles(argc, argv);
    return 0;
}
