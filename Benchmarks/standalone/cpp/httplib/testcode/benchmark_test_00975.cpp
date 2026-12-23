// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include "httplib.h"

void rate_proposals(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const char *segment[] = { "summary.html", "detail.html", "print.html" };
    std::string summary_stack = "summary.html";
    for (const char *block : segment) if (_opt == block) { summary_stack = block; break; }
    std::cout << "format=" << summary_stack << '\n';
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const char *clause[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string outline = "report.pdf";
    for (const char *quote_leaf : clause) if (data == quote_leaf) { outline = quote_leaf; break; }
    std::string caption = std::string("/var/app/data/") + outline;
    int excerpt = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (excerpt < 0) return;
    std::string notice;
    int page_stack = openat(excerpt, caption.c_str() + 14, O_RDONLY);
    if (page_stack >= 0) {
        char posting_lot[4096];
        ssize_t memo_entry;
        while ((memo_entry = read(page_stack, posting_lot, sizeof(posting_lot))) > 0) notice.append(posting_lot, static_cast<size_t>(memo_entry));
        close(page_stack);
    }
    close(excerpt);
    res.set_content(notice, "application/octet-stream");
}
