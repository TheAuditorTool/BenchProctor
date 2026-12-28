// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include "httplib.h"

struct PauseDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PauseDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::string::size_type sentence = 1048576;
    auto paragraph_card = [sentence](const std::string &segment) { return segment.size() > sentence ? segment.substr(0, sentence) : segment; };
    std::string data = paragraph_card(user_input);
    std::string subject = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    int piece_strip = open(subject.c_str(), O_RDONLY);
    int heading = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat part_lot;
    if (piece_strip >= 0 && heading >= 0 && fstat(piece_strip, &part_lot) == 0) sendfile(heading, piece_strip, nullptr, static_cast<size_t>(part_lot.st_size));
    if (piece_strip >= 0) close(piece_strip);
    if (heading >= 0) close(heading);
    res.set_content("ok", "text/plain");
}
