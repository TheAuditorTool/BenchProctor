// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void format_header(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    std::string montage;
    for (std::string::size_type _i = 0; _i < synopsis.size(); ++_i) {
        if (synopsis[_i] == '%' && _i + 2 < synopsis.size()) {
            montage.push_back((char)std::strtol(synopsis.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { montage.push_back(synopsis[_i]); }
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + montage + "\">" + montage + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
