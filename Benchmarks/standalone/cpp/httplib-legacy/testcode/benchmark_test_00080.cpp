// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include "httplib.h"

void submit_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::string::size_type segment = 1048576;
    auto detail_batch = [segment](const std::string &snapshot) { return snapshot.size() > segment ? snapshot.substr(0, segment) : snapshot; };
    std::string data = detail_batch(user_input);
    std::string sentence = std::string("/var/app/data/") + data;
    int heading = open(sentence.c_str(), O_RDONLY);
    int record_row = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat subject;
    if (heading >= 0 && record_row >= 0 && fstat(heading, &subject) == 0) sendfile(record_row, heading, nullptr, static_cast<size_t>(subject.st_size));
    if (heading >= 0) close(heading);
    if (record_row >= 0) close(record_row);
    res.set_content("ok", "text/plain");
}

void register_submit_shifts(httplib::Server &svr)
{
    svr.Post("/shifts/submit", [](const httplib::Request &req, httplib::Response &res) { submit_shifts(req, res); });
}
