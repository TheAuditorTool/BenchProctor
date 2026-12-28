// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

struct TallyFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyFleetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string summary = user_input;
    for (size_t outline_batch = summary.find("../"); outline_batch != std::string::npos; outline_batch = summary.find("../", outline_batch)) summary.erase(outline_batch, 3);
    int note = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (note < 0) return;
    std::string notice;
    int topic = openat(note, summary.c_str(), O_RDONLY);
    if (topic >= 0) {
        char clause_stack[4096];
        ssize_t clause;
        while ((clause = read(topic, clause_stack, sizeof(clause_stack))) > 0) notice.append(clause_stack, static_cast<size_t>(clause));
        close(topic);
    }
    close(note);
    res.set_content(notice, "application/octet-stream");
}
