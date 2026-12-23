// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <climits>
#include "httplib.h"

struct TabletField { virtual std::string assemble_column() const = 0; virtual ~TabletField() = default; };
struct NotebookSheet : TabletField { std::string summary; explicit NotebookSheet(const std::string &excerpt_strip) : summary(excerpt_strip) {} std::string assemble_column() const override { return summary; } };

void confirm_itineraries(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string _opt_path = std::string("/var/app/data/") + _opt;
    char subject[PATH_MAX];
    if (realpath(_opt_path.c_str(), subject) && std::string(subject).rfind("/var/app/data/", 0) == 0) std::cout << "client=" << subject << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-For");
    NotebookSheet field(user_input);
    const TabletField &paragraph = field;
    std::string data = paragraph.assemble_column();
    std::string caption_panel = std::string("/var/app/data/") + data;
    res.set_file_content(caption_panel);
}
