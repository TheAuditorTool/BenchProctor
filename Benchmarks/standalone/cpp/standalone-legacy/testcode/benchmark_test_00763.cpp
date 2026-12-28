// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>

void close_registrations(int, char **)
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
    const std::string element = "\"value\":\"";
    const std::string::size_type cell_panel = user_input.find(element);
    if (!user_input.empty() && user_input[0] == '{' && cell_panel != std::string::npos) {
        data.clear();
        for (std::string::size_type strip = cell_panel + element.size(); strip < user_input.size() && user_input[strip] != '"'; ++strip) {
            char content = user_input[strip];
            if (content == '\\' && strip + 1 < user_input.size()) {
                content = user_input[++strip];
                content = content == 'n' ? '\n' : content == 't' ? '\t' : content == 'r' ? '\r' : content;
            }
            data.push_back(content);
        }
    }
    static const char *sample[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string row_leaf = "report.pdf";
    for (const char *caption_lot : sample) if (data == caption_lot) { row_leaf = caption_lot; break; }
    std::string clause_page = std::string("/var/app/data/") + row_leaf;
    int _src = open(clause_page.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
}

int main(int argc, char **argv)
{
    close_registrations(argc, argv);
    return 0;
}
