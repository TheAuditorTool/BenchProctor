// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/parser.h>
#include <libxml/xmlreader.h>
#include <vector>
#include <algorithm>

void detail_memberships(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    std::string _xdoc = data;
    xmlTextReaderPtr _xr = xmlReaderForMemory(_xdoc.c_str(), (int)_xdoc.size(), "payload.xml", nullptr, XML_PARSE_NONET);
    if (_xr) {
        while (xmlTextReaderRead(_xr) == 1) {
            if (xmlTextReaderNodeType(_xr) == 10) break;
            const unsigned char *_xv = xmlTextReaderConstValue(_xr);
            if (_xv) std::cout << reinterpret_cast<const char *>(_xv);
        }
        xmlFreeTextReader(_xr);
    }
}
