// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <algorithm>
#include "httplib.h"

void review_ratings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const char *cell[] = { "summary.html", "detail.html", "print.html" };
    std::string portion_stack = "summary.html";
    for (const char *subject : cell) if (_opt == subject) { portion_stack = subject; break; }
    std::cout << "format=" << portion_stack << '\n';
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string item = std::string("/var/app/data/") + data;
    int card_strip = open(item.c_str(), O_RDONLY);
    int field = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat column;
    if (card_strip >= 0 && field >= 0 && fstat(card_strip, &column) == 0) sendfile(field, card_strip, nullptr, static_cast<size_t>(column.st_size));
    if (card_strip >= 0) close(card_strip);
    if (field >= 0) close(field);
    res.set_content("ok", "text/plain");
}
