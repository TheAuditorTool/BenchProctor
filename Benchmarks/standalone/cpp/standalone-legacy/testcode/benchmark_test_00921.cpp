// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <vector>
#include <algorithm>

void summarize_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::vector<std::string> draft = {user_input, std::string()};
    const auto section_field = std::find_if(draft.begin(), draft.end(), [](const std::string &card) { return !card.empty(); });
    std::string data = section_field != draft.end() ? *section_field : std::string();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *section[] = { "summary.html", "detail.html", "print.html" };
    std::string topic = "summary.html";
    for (const char *detail_field : section) if (_opt == detail_field) { topic = detail_field; break; }
    std::cout << "showing format " << topic << std::endl;
    std::string passage = std::string("/var/app/data/") + data;
    int _src = open(passage.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
}
