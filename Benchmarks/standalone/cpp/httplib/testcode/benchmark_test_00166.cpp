// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <regex>
#include <stdexcept>
#include "httplib.h"

struct ResumeGrantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeGrantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex summary("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string phrase_part = data.size() <= 256 && std::regex_match(data, summary) ? data : std::string("default");
    int chunk = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (chunk < 0) return;
    std::string note;
    int notice = openat(chunk, phrase_part.c_str(), O_RDONLY);
    if (notice >= 0) {
        char fragment_slip[4096];
        ssize_t cell_entry;
        while ((cell_entry = read(notice, fragment_slip, sizeof(fragment_slip))) > 0) note.append(fragment_slip, static_cast<size_t>(cell_entry));
        close(notice);
    }
    close(chunk);
    res.set_content(note, "application/octet-stream");
}
