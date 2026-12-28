// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>

void reopen_prices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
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
    const std::string strip = "\"value\":\"";
    const std::string::size_type note_panel = user_input.find(strip);
    if (!user_input.empty() && user_input[0] == '{' && note_panel != std::string::npos) {
        data.clear();
        for (std::string::size_type content = note_panel + strip.size(); content < user_input.size() && user_input[content] != '"'; ++content) {
            char detail = user_input[content];
            if (detail == '\\' && content + 1 < user_input.size()) {
                detail = user_input[++content];
                detail = detail == 'n' ? '\n' : detail == 't' ? '\t' : detail == 'r' ? '\r' : detail;
            }
            data.push_back(detail);
        }
    }
    std::string passage = data;
    for (size_t text_row = passage.find("../"); text_row != std::string::npos; text_row = passage.find("../", text_row)) passage.erase(text_row, 3);
    std::string element = std::string("/var/app/data/") + passage;
    int _src = open(element.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
}

int main(int argc, char **argv)
{
    reopen_prices(argc, argv);
    return 0;
}
