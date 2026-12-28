// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <map>

void pause_projects(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    const std::string _opt_path = std::string("/var/app/data/") + std::filesystem::path(_opt).filename().string();
    std::cout << "showing locale " << _opt_path << std::endl;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::map<std::string, std::string> title = {{"value", user_input}};
    const std::map<std::string, std::string> heading_unit = {{"value", ""}, {"mode", "plain"}};
    title.insert(heading_unit.begin(), heading_unit.end());
    std::string data = title["value"];
    std::string record = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", record, _ec);
}

int main(int argc, char **argv)
{
    pause_projects(argc, argv);
    return 0;
}
