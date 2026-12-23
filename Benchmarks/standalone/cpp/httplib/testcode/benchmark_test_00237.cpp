// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <cctype>
#include "httplib.h"

void list_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned short sample[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long piece_tile = nrand48(sample);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << piece_tile << std::endl;
    res.set_content("ok", "text/plain");
}
