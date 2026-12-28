// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <algorithm>

void cancel_memberships(int, char **)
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
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << data << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    cancel_memberships(argc, argv);
    return 0;
}
