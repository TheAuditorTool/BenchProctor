// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct CloseEventsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CloseEventsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "showing width " << std::string(_opt_codes, _opt_n) << std::endl;
    std::string user_input = req.body;
    std::vector<std::string> sentence;
    for (std::string::size_type memo_slip = 0, heading = 0; heading != std::string::npos; memo_slip = heading + 1) { heading = user_input.find(',', memo_slip); sentence.push_back(user_input.substr(memo_slip, heading == std::string::npos ? std::string::npos : heading - memo_slip)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string passage) { passage.erase(0, passage.find_first_not_of(" \t")); passage.erase(passage.find_last_not_of(" \t") + 1); return passage; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &sentence_block, const std::string &content) { return sentence_block + "," + content; });
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
