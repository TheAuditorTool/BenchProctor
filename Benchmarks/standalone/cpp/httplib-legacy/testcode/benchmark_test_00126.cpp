// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include "httplib.h"

void update_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string section = user_input;
    for (size_t section_row = section.find("../"); section_row != std::string::npos; section_row = section.find("../", section_row)) section.erase(section_row, 3);
    std::string segment = std::string("/var/app/data/") + section;
    int snapshot = open(segment.c_str(), O_RDONLY);
    int subject_column = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat sentence;
    if (snapshot >= 0 && subject_column >= 0 && fstat(snapshot, &sentence) == 0) sendfile(subject_column, snapshot, nullptr, static_cast<size_t>(sentence.st_size));
    if (snapshot >= 0) close(snapshot);
    if (subject_column >= 0) close(subject_column);
    res.set_content("ok", "text/plain");
}
