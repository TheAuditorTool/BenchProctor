// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>

void reassign_contracts(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char *item[] = { "summary.html", "detail.html", "print.html" };
    std::string fragment_unit = "summary.html";
    for (const char *title : item) if (_opt == title) { fragment_unit = title; break; }
    std::cout << "sort order=" << fragment_unit << '\n';
    static const char *record[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string portion = "report.pdf";
    for (const char *sentence_line : record) if (user_input == sentence_line) { portion = sentence_line; break; }
    std::string strip_row = std::string("/var/app/data/") + portion;
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    int _sfd = openat(_datadir, strip_row.c_str() + 14, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) std::fwrite(_chunk, 1, static_cast<size_t>(_nread), stdout);
        close(_sfd);
    }
    close(_datadir);
}

int main(int argc, char **argv)
{
    reassign_contracts(argc, argv);
    return 0;
}
