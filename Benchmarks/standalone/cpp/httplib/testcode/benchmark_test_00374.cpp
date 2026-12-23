// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

struct SummarizeRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeRatingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    static const char *clause[] = { "summary.html", "detail.html", "print.html" };
    std::string fragment_tile = "summary.html";
    for (const char *notice : clause) if (_opt == notice) { fragment_tile = notice; break; }
    std::cout << "format=" << fragment_tile << '\n';
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    if (!user_input.empty()) data = user_input;
    int excerpt = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (excerpt < 0) return;
    std::string segment;
    int content_record = openat(excerpt, data.c_str(), O_RDONLY);
    if (content_record >= 0) {
        char block[4096];
        ssize_t outline;
        while ((outline = read(content_record, block, sizeof(block))) > 0) segment.append(block, static_cast<size_t>(outline));
        close(content_record);
    }
    close(excerpt);
    res.set_content(segment, "application/octet-stream");
}
