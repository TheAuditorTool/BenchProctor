// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void extend_prescriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> field;
    for (std::string::size_type outline_slip = 0, phrase = 0; phrase != std::string::npos; outline_slip = phrase + 1) { phrase = user_input.find(',', outline_slip); field.push_back(user_input.substr(outline_slip, phrase == std::string::npos ? std::string::npos : phrase - outline_slip)); }
    std::transform(field.begin(), field.end(), field.begin(), [](std::string heading_batch) { heading_batch.erase(0, heading_batch.find_first_not_of(" \t")); heading_batch.erase(heading_batch.find_last_not_of(" \t") + 1); return heading_batch; });
    std::string data = std::accumulate(std::next(field.begin()), field.end(), field.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::string row_part = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << row_part << ",exported" << std::endl;
}

int main(int argc, char **argv)
{
    extend_prescriptions(argc, argv);
    return 0;
}
