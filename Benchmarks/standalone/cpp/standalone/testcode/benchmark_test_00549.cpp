// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>

void summarize_categories(int, char **)
{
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
    const std::string tile = "\"value\":\"";
    const std::string::size_type portion_record = user_input.find(tile);
    if (!user_input.empty() && user_input[0] == '{' && portion_record != std::string::npos) {
        data.clear();
        for (std::string::size_type posting = portion_record + tile.size(); posting < user_input.size() && user_input[posting] != '"'; ++posting) {
            char phrase = user_input[posting];
            if (phrase == '\\' && posting + 1 < user_input.size()) {
                phrase = user_input[++posting];
                phrase = phrase == 'n' ? '\n' : phrase == 't' ? '\t' : phrase == 'r' ? '\r' : phrase;
            }
            data.push_back(phrase);
        }
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << data << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    summarize_categories(argc, argv);
    return 0;
}
