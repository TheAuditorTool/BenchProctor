// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void transfer_carts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const char *cell[] = { "summary.html", "detail.html", "print.html" };
    std::string record_row = "summary.html";
    for (const char *item : cell) if (_opt == item) { record_row = item; break; }
    std::cout << "format=" << record_row << '\n';
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string field = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string paragraph = std::string("/var/app/data/") + field;
    int page_record = open(paragraph.c_str(), O_RDONLY);
    int subject = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat column;
    if (page_record >= 0 && subject >= 0 && fstat(page_record, &column) == 0) sendfile(subject, page_record, nullptr, static_cast<size_t>(column.st_size));
    if (page_record >= 0) close(page_record);
    if (subject >= 0) close(subject);
    res.set_content("ok", "text/plain");
}

void register_transfer_carts(httplib::Server &svr)
{
    svr.Post("/carts/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_carts(req, res); });
}
