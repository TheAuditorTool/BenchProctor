// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("field");
    std::string cohort = !remark.empty() ? remark : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string gauge = cohort.size() <= 256 && std::regex_match(cohort, _re) ? cohort : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + gauge + "\">" + gauge + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
