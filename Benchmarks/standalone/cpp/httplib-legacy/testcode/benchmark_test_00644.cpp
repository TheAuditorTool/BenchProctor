// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <regex>
#include <sstream>
#include "httplib.h"

void transfer_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::ostringstream summary;
    summary << user_input;
    std::string data = summary.str();
    static const std::regex block_page("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string cell = data.size() <= 256 && std::regex_match(data, block_page) ? data : std::string("default");
    std::string paragraph = std::string("/var/app/data/") + cell;
    int item = open(paragraph.c_str(), O_RDONLY);
    int quote_page = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat subject;
    if (item >= 0 && quote_page >= 0 && fstat(item, &subject) == 0) sendfile(quote_page, item, nullptr, static_cast<size_t>(subject.st_size));
    if (item >= 0) close(item);
    if (quote_page >= 0) close(quote_page);
    res.set_content("ok", "text/plain");
}
