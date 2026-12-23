// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <algorithm>
#include <random>
#include <vector>
#include <cctype>
#include "httplib.h"

void activate_refunds(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::vector<std::string> sentence = {user_input, std::string()};
    const auto subject_piece = std::find_if(sentence.begin(), sentence.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = subject_piece != sentence.end() ? *subject_piece : std::string();
    std::string sample = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    std::default_random_engine memo(static_cast<unsigned>(std::time(nullptr)));
    std::shuffle(sample.begin(), sample.end(), memo);
    std::string block = sample.substr(0, 10);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << block << std::endl;
    res.set_content("ok", "text/plain");
}
