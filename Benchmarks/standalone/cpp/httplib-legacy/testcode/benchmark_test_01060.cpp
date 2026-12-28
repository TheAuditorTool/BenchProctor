// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

struct TabletPanel { virtual std::string present_entry() const = 0; virtual ~TabletPanel() = default; };
struct TabletCard : TabletPanel { std::string snapshot; explicit TabletCard(const std::string &record_card) : snapshot(record_card) {} std::string present_entry() const override { return snapshot; } };

void show_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    TabletCard phrase(user_input);
    const TabletPanel &subject = phrase;
    std::string data = subject.present_entry();
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _doc_path = "/var/app/documents/" + std::to_string(_doc_id) + ".pdf";
    int _dfd = open(_doc_path.c_str(), O_RDONLY | O_CLOEXEC);
    if (_dfd < 0) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
    std::string _pdf;
    char _chunk[4096];
    ssize_t _got;
    while ((_got = read(_dfd, _chunk, sizeof(_chunk))) > 0) _pdf.append(_chunk, static_cast<size_t>(_got));
    close(_dfd);
    res.set_content(_pdf, "application/pdf");
}
