// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.matches[1].str();
    std::string persona = excerpt;
    persona.erase(persona.begin(), std::find_if(persona.begin(), persona.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string wording = persona.size() <= 256 && std::regex_match(persona, std::regex("^(plain|markdown|html|text)$")) ? persona : std::string("plain");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + wording + "\">" + wording + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
